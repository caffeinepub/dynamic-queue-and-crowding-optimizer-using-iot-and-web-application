import Time "mo:core/Time";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";

actor {
  type Contact = {
    fullName : Text;
    phoneNumber : Text;
    isFavorite : Bool;
  };

  type CrowdStatus = {
    #low;
    #medium;
    #high;
  };

  module CrowdStatus {
    public func toText(cs : CrowdStatus) : Text {
      switch (cs) {
        case (#low) { "low" };
        case (#medium) { "medium" };
        case (#high) { "high" };
      };
    };
  };

  type SensorRecord = {
    sensorId : Text;
    locationName : Text;
    queueCount : Nat;
    lastUpdatedTime : Time.Time;
    crowdStatus : CrowdStatus;
  };

  func calculateCrowdStatus(queueCount : Nat) : CrowdStatus {
    if (queueCount < 6) {
      #low;
    } else if (queueCount < 15) {
      #medium;
    } else {
      #high;
    };
  };

  let sensorRecords = Map.empty<Text, SensorRecord>();

  public shared ({ caller }) func updateSensor(sensorId : Text, locationName : Text, queueCount : Nat) : async () {
    let now = Time.now();
    let newRecord : SensorRecord = {
      sensorId;
      locationName;
      queueCount;
      lastUpdatedTime = now;
      crowdStatus = calculateCrowdStatus(queueCount);
    };
    sensorRecords.add(sensorId, newRecord);
  };

  public query ({ caller }) func getSensor(sensorId : Text) : async SensorRecord {
    switch (sensorRecords.get(sensorId)) {
      case (null) { Runtime.trap("Sensor not found") };
      case (?record) { record };
    };
  };

  public query ({ caller }) func getAllSensors() : async [SensorRecord] {
    sensorRecords.values().toArray();
  };

  public shared ({ caller }) func populateSampleContacts() : async [Contact] {
    let sampleContacts = [
      {
        fullName = "Jane Doe";
        phoneNumber = "4085551345";
        isFavorite = false;
      },
      {
        fullName = "John Smith";
        phoneNumber = "4085552311";
        isFavorite = false;
      },
      {
        fullName = "Emily Brown";
        phoneNumber = "4085559871";
        isFavorite = true;
      },
      {
        fullName = "Andrew Green";
        phoneNumber = "4085556543";
        isFavorite = false;
      },
      {
        fullName = "Mary White";
        phoneNumber = "4085552222";
        isFavorite = true;
      },
      {
        fullName = "Tamara Rose";
        phoneNumber = "4085557812";
        isFavorite = true;
      },
    ];
    sampleContacts;
  };
};
