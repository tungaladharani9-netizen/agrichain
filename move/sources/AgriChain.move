module AgriChain::AgriChain {
    use std::signer;
    use std::string;
    use std::option;
    use aptos_framework::coin;
    use aptos_framework::object::{Self, Object, ConstructorRef};
    use aptos_std::object_ext;

    // Errors
    const ENOT_LISTING_OWNER: u64 = 1;
    const EINSUFFICIENT_BID: u64 = 2;
    const ENOT_HIGHEST_BIDDER: u64 = 3;
    const ELISTING_NOT_ACTIVE: u64 = 4;
    const EDELIVERY_ALREADY_CONFIRMED: u64 = 5;

    // Struct to hold listing data stored on the Object
    struct Listing has key {
        farmer: address,
        crop_type: string::String,
        quantity: u64,
        quality: string::String,
        image_uri: string::String,
        min_bid: u64,
        highest_bid: u64,
        highest_bidder: address,
        is_fulfilled: bool,
        // Coin type for the bid (e.g., USDC, APT)
        coin_type: address,
    }

    // Struct emitted as an event when a new listing is created
    struct ListingCreatedEvent has drop, store {
        object_addr: address,
        farmer: address,
        crop_type: string::String,
        min_bid: u64,
    }

    // Struct emitted as an event when a new bid is placed
    struct BidPlacedEvent has drop, store {
        object_addr: address,
        bidder: address,
        amount: u64,
    }

    // Create a new listing (mints an Object/NFT representing the produce)
    public entry fun create_listing(
        farmer: &signer,
        crop_type: string::String,
        quantity: u64,
        quality: string::String,
        image_uri: string::String,
        min_bid: u64,
        coin_type: address,
        constructor_ref: &ConstructorRef,
    ) {
        let farmer_addr = signer::address_of(farmer);
        let object_signer = object::generate_signer(constructor_ref);
        let object_addr = object::object_from_constructor_ref<Object>(constructor_ref);

        // Create the Listing resource and store it on the Object
        move_to(
            &object_signer,
            Listing {
                farmer: farmer_addr,
                crop_type,
                quantity,
                quality,
                image_uri,
                min_bid,
                highest_bid: 0,
                highest_bidder: farmer_addr, // Initially set to farmer
                is_fulfilled: false,
                coin_type,
            }
        );

        // Emit an event
        event::emit(ListingCreatedEvent {
            object_addr,
            farmer: farmer_addr,
            crop_type,
            min_bid,
        });
    }

    // Public function to place a bid on a listing
    public entry fun place_bid(
        bidder: &signer,
        object_addr: address,
        bid_amount: u64,
    ) acquires Listing {
        let listing = borrow_global_mut<Listing>(object_addr);
        let bidder_addr = signer::address_of(bidder);

        assert!(!listing.is_fulfilled, ELISTING_NOT_ACTIVE);
        assert!(bid_amount > listing.highest_bid && bid_amount >= listing.min_bid, EINSUFFICIENT_BID);

        // Logic for refunding the previous highest bidder would go here in a full implementation
        // For MVP, we simply update the highest bid

        listing.highest_bid = bid_amount;
        listing.highest_bidder = bidder_addr;

        // Emit an event
        event::emit(BidPlacedEvent {
            object_addr,
            bidder: bidder_addr,
            amount: bid_amount,
        });
    }

    // Farmer confirms the delivery, releasing funds to themselves and transferring the NFT to the buyer
    public entry fun confirm_delivery(
        farmer: &signer,
        object_addr: address,
    ) acquires Listing {
        let farmer_addr = signer::address_of(farmer);
        let listing = borrow_global_mut<Listing>(object_addr);

        assert!(listing.farmer == farmer_addr, ENOT_LISTING_OWNER);
        assert!(!listing.is_fulfilled, EDELIVERY_ALREADY_CONFIRMED);
        assert!(listing.highest_bidder != farmer_addr, ENOT_HIGHEST_BIDDER); // Ensure someone actually bid

        // Mark the listing as fulfilled
        listing.is_fulfilled = true;

        // In a full version, this would transfer the locked funds from the bidder to the farmer here.
        // For this MVP, the bidding is just a promise. Integrating a full escrow with `coin` is the next step.
        // transfer<CoinType>(listing.highest_bidder, farmer_addr, listing.highest_bid);

        // Transfer ownership of the Object (NFT) to the winning bidder
        let object = object::address_to_object<Object>(object_addr);
        object::transfer(object, listing.highest_bidder);
    }

    // Getter function to read listing details (for frontend)
    public fun get_listing_details(object_addr: address): (
        address,
        string::String,
        u64,
        string::String,
        string::String,
        u64,
        u64,
        address,
        bool,
        address
    ) acquires Listing {
        let listing = borrow_global<Listing>(object_addr);
        (
            listing.farmer,
            listing.crop_type,
            listing.quantity,
            listing.quality,
            listing.image_uri,
            listing.min_bid,
            listing.highest_bid,
            listing.highest_bidder,
            listing.is_fulfilled,
            listing.coin_type
        )
    }
}