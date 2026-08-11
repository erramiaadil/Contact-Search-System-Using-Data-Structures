const readline = require("readline");

// Contact class
class Contact {
  constructor(name, phone) {
    this.name = name;
    this.phone = phone;
  }

  toString() {
    return `${this.name} - ${this.phone}`;
  }
}

// Node for the doubly linked list
class Node {
  constructor(contact) {
    this.contact = contact;
    this.prev = null;
    this.next = null;
  }
}

// Doubly Linked List
class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  append(contact) {
    const newNode = new Node(contact);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }
  }

  displayForward() {
    if (this.head === null) {
      console.log("No contacts found.");
      return;
    }

    let current = this.head;

    while (current !== null) {
      console.log(current.contact.toString());
      current = current.next;
    }
  }

  displayBackward() {
    if (this.tail === null) {
      console.log("No contacts found.");
      return;
    }

    let current = this.tail;

    while (current !== null) {
      console.log(current.contact.toString());
      current = current.prev;
    }
  }
}

// Contact Manager
class ContactManager {
  constructor() {
    // Doubly linked list
    this.contacts = new DoublyLinkedList();

    // Hash table
    this.contactHash = {};
  }

  addContact(name, phone) {
    const contact = new Contact(name, phone);

    // Store the same contact object in the linked list
    this.contacts.append(contact);

    // Store the same contact object in the hash table
    this.contactHash[name.toLowerCase()] = contact;

    console.log("Contact added.");
  }

  // Naive substring search
  naiveSubstringSearch(text, pattern) {
    text = text.toLowerCase();
    pattern = pattern.toLowerCase();

    for (let i = 0; i <= text.length - pattern.length; i++) {
      let match = true;

      for (let j = 0; j < pattern.length; j++) {
        if (text[i + j] !== pattern[j]) {
          match = false;
          break;
        }
      }

      if (match) {
        return true;
      }
    }

    return false;
  }

  // Search contacts using substring matching
  searchByKeyword(keyword) {
    let current = this.contacts.head;
    let found = false;

    while (current !== null) {
      if (this.naiveSubstringSearch(current.contact.name, keyword)) {
        console.log(`Match found: ${current.contact}`);
        found = true;
      }

      current = current.next;
    }

    if (!found) {
      console.log("No matching contacts found.");
    }
  }

  // Search using the hash table
  searchByName(name) {
    const contact = this.contactHash[name.toLowerCase()];

    if (contact) {
      console.log(`Contact found: ${contact}`);
    } else {
      console.log("Contact not found.");
    }
  }
}

// Create contact manager
const manager = new ContactManager();

// Create command-line interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Ask user for input
function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim());
    });
  });
}

// Display menu
function displayMenu() {
  console.log("\n==============================");
  console.log("   CONTACT MANAGEMENT SYSTEM");
  console.log("==============================");
  console.log("1. Add Contact");
  console.log("2. Search by Keyword");
  console.log("3. Search by Exact Name");
  console.log("4. View All (Forward)");
  console.log("5. View All (Backward)");
  console.log("6. Exit");
  console.log("==============================");
}

// Main program
async function main() {
  while (true) {
    displayMenu();

    const option = await askQuestion("\nEnter option: ");

    switch (option) {
      case "1": {
        const name = await askQuestion("Name: ");
        const phone = await askQuestion("Phone: ");

        if (name === "") {
          console.log("Name cannot be empty.");
        } else if (phone === "") {
          console.log("Phone cannot be empty.");
        } else {
          manager.addContact(name, phone);
        }

        break;
      }

      case "2": {
        const keyword = await askQuestion("Search keyword: ");

        if (keyword === "") {
          console.log("Keyword cannot be empty.");
        } else {
          manager.searchByKeyword(keyword);
        }

        break;
      }

      case "3": {
        const name = await askQuestion("Enter exact name: ");

        if (name === "") {
          console.log("Name cannot be empty.");
        } else {
          manager.searchByName(name);
        }

        break;
      }

      case "4":
        console.log("\nContacts (Forward):");
        manager.contacts.displayForward();
        break;

      case "5":
        console.log("\nContacts (Backward):");
        manager.contacts.displayBackward();
        break;

      case "6":
        console.log("Goodbye!");
        rl.close();
        return;

      default:
        console.log("Invalid option. Please try again.");
    }
  }
}

// Start program
main();
