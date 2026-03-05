import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Text "mo:core/Text";

actor {
  // Custom Types
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : ?Text;
    subject : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compare(submission1 : ContactSubmission, submission2 : ContactSubmission) : Order.Order {
      Int.compare(submission1.timestamp, submission2.timestamp);
    };
  };

  type FirmStats = {
    yearsOfExperience : Nat;
    projectsCompleted : Nat;
    clientsCount : Nat;
    awards : Nat;
  };

  // Persistent Data Structures
  let contactSubmissions = Map.empty<Time.Time, ContactSubmission>();
  var firmStats : FirmStats = {
    yearsOfExperience = 0;
    projectsCompleted = 0;
    clientsCount = 0;
    awards = 0;
  };

  // Core Functionality
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : ?Text, subject : Text, message : Text) : async () {
    let timestamp = Time.now();
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      subject;
      message;
      timestamp;
    };
    contactSubmissions.add(timestamp, submission);
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort().reverse(); // newest first
  };

  public shared ({ caller }) func updateFirmStats(yearsOfExperience : Nat, projectsCompleted : Nat, clientsCount : Nat, awards : Nat) : async () {
    firmStats := {
      yearsOfExperience;
      projectsCompleted;
      clientsCount;
      awards;
    };
  };

  public query ({ caller }) func getFirmStats() : async FirmStats {
    firmStats;
  };
};
