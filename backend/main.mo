import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Nat32 "mo:core/Nat32";
import Principal "mo:core/Principal";

actor {
  type Reward = {
    amount : Nat32;
    type_ : Text;
    timestamp : Nat32;
  };

  module Reward {
    public func compare(reward1 : Reward, reward2 : Reward) : Order.Order {
      Nat32.compare(reward1.timestamp, reward2.timestamp);
    };
  };

  type Player = {
    principal : Principal;
    balance : Nat32;
    rewards : [Reward];
    adRevenue : Nat32;
    payoutBoostActive : Bool;
  };

  module Player {
    public func compare(player1 : Player, player2 : Player) : Order.Order {
      Nat32.compare(player1.balance, player2.balance);
    };
  };

  type Room = {
    code : Text;
    creator : Principal;
    host : ?Principal;
    players : List.List<Principal>;
    // We use a Bag data structure to store the ready status of players.
    readyStatus : Map.Map<Principal, Bool>;
    active : Bool;
  };

  let players = Map.empty<Principal, Player>();
  let rooms = Map.empty<Text, Room>();

  // Helper type for minimal room updates.
  type MinimalRoom = {
    code : Text;
    host : ?Principal;
    active : Bool;
  };

  public shared ({ caller }) func createPlayer() : async () {
    if (players.containsKey(caller)) { Runtime.trap("Player already exists") };
    let player : Player = {
      principal = caller;
      balance = 0;
      rewards = [];
      adRevenue = 0;
      payoutBoostActive = false;
    };
    players.add(caller, player);
  };

  public shared ({ caller }) func earnReward(amount : Nat32, rewardType : Text) : async Nat32 {
    let prevPlayer = players.get(caller);
    switch (prevPlayer) {
      case (null) { Runtime.trap("Player not found") };
      case (?player) {
        let newReward : Reward = {
          amount;
          type_ = rewardType;
          timestamp = 1; // Simulate timestamp
        };
        let updatedPlayer = {
          principal = caller;
          balance = player.balance + amount;
          rewards = player.rewards.concat([newReward]);
          adRevenue = player.adRevenue;
          payoutBoostActive = player.payoutBoostActive;
        };
        players.add(caller, updatedPlayer);
        updatedPlayer.balance;
      };
    };
  };

  public shared ({ caller }) func recordAdImpression(amount : Nat32) : async Nat32 {
    let prevPlayer = players.get(caller);
    switch (prevPlayer) {
      case (null) { Runtime.trap("Player not found") };
      case (?player) {
        let updatedPlayer = {
          principal = caller;
          balance = player.balance;
          rewards = player.rewards;
          adRevenue = player.adRevenue + amount;
          payoutBoostActive = player.payoutBoostActive;
        };
        players.add(caller, updatedPlayer);
        updatedPlayer.adRevenue;
      };
    };
  };

  public shared ({ caller }) func purchaseBoost() : async () {
    let prevPlayer = players.get(caller);
    switch (prevPlayer) {
      case (null) { Runtime.trap("Player not found") };
      case (?player) {
        if (player.payoutBoostActive) { Runtime.trap("Boost already active") };
        let updatedPlayer = {
          principal = caller;
          balance = player.balance;
          rewards = player.rewards;
          adRevenue = player.adRevenue;
          payoutBoostActive = true;
        };
        players.add(caller, updatedPlayer);
      };
    };
  };

  public shared ({ caller }) func createRoom(code : Text) : async () {
    switch (rooms.get(code)) {
      case (?_) { Runtime.trap("Room already exists") };
      case (null) {
        let room : Room = {
          code;
          creator = caller;
          host = ?caller;
          players = List.empty<Principal>();
          readyStatus = Map.empty<Principal, Bool>();
          active = false;
        };
        rooms.add(code, room);
      };
    };
  };

  public shared ({ caller }) func joinRoom(code : Text) : async () {
    let currentRoom = rooms.get(code);
    switch (currentRoom) {
      case (null) { Runtime.trap("Room not found") };
      case (?room) {
        let newRoom = {
          code = room.code;
          creator = room.creator;
          host = room.host;
          // Add the player to the players Bag.
          players = List.fromArray(room.players.toArray().concat([caller]));
          readyStatus = room.readyStatus;
          active = room.active;
        };
        rooms.add(code, newRoom);
      };
    };
  };

  public shared ({ caller }) func setReadyStatus(code : Text, ready : Bool) : async () {
    let currentRoom = rooms.get(code);
    switch (currentRoom) {
      case (null) { Runtime.trap("Room not found") };
      case (?room) {
        // Update ready status using the Map Bag.
        room.readyStatus.add(caller, ready);
      };
    };
  };

  public shared ({ caller }) func setHost(code : Text, host : Principal) : async () {
    let currentRoom = rooms.get(code);
    switch (currentRoom) {
      case (null) { Runtime.trap("Room not found") };
      case (?room) {
        let newRoom = {
          code = room.code;
          creator = room.creator;
          host = ?host;
          players = room.players;
          readyStatus = room.readyStatus;
          active = room.active;
        };
        rooms.add(code, newRoom);
      };
    };
  };

  public query ({ caller }) func getPlayerRewards() : async [Reward] {
    switch (players.get(caller)) {
      case (null) { Runtime.trap("Player not found") };
      case (?player) { player.rewards.sort() };
    };
  };

  public query ({ caller }) func getRoomStatus(code : Text) : async MinimalRoom {
    switch (rooms.get(code)) {
      case (null) { Runtime.trap("Room not found") };
      case (?room) { { code = room.code; host = room.host; active = room.active } };
    };
  };

  public query ({ caller }) func getAllPlayersByBalance() : async [Player] {
    players.values().toArray().sort();
  };
};
