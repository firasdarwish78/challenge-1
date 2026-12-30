
# Merge Sort – AI Responses

## 1. ChatGPT
# Room Booking Application — UML Class Diagram

## UML Class Diagram

![Room Booking UML Diagram](images/chatgbtuml.svg)
## 1. PlantUML Class Diagram

The diagram below models users, administrators, rooms, bookings, authentication, and booking coordination.

## UML Class Diagram

![Room Booking Application UML Diagram](chatgbt uml.svg)
```plantuml
@startuml
skinparam classAttributeIconSize 0

class User {
  - userId: int
  - fullName: String
  - email: String
  - passwordHash: String
  + register(): boolean
  + login(email: String, password: String): boolean
  + viewAvailableRooms(date: Date, start: LocalTime, end: LocalTime): List<Room>
  + bookRoom(room: Room, date: Date, start: LocalTime, end: LocalTime): Booking
  + cancelBooking(bookingId: int): boolean
}

class Administrator {
  + addRoom(room: Room): boolean
  + updateRoom(room: Room): boolean
  + removeRoom(roomId: int): boolean
}

class Room {
  - roomId: int
  - name: String
  - capacity: int
  - location: String
  + updateDetails(name: String, capacity: int, location: String): void
}

class Booking {
  - bookingId: int
  - date: Date
  - startTime: LocalTime
  - endTime: LocalTime
  - status: BookingStatus
  + confirm(): void
  + cancel(): void
  + overlaps(other: Booking): boolean
}

class BookingService {
  + findAvailableRooms(date: Date, start: LocalTime, end: LocalTime): List<Room>
  + createBooking(user: User, room: Room, date: Date, start: LocalTime, end: LocalTime): Booking
  + cancelBooking(user: User, bookingId: int): boolean
  - hasConfirmedOverlap(room: Room, date: Date, start: LocalTime, end: LocalTime): boolean
}

class AuthenticationService {
  + register(fullName: String, email: String, password: String): User
  + login(email: String, password: String): User
}

enum BookingStatus {
  PENDING
  CONFIRMED
  CANCELLED
}

Administrator --|> User

User "1" -- "0..*" Booking : makes
Room "1" -- "0..*" Booking : is reserved in
Booking --> "1" BookingStatus : has status

User ..> BookingService : requests bookings
Administrator ..> Room : manages
BookingService ..> Booking : creates / checks
BookingService ..> Room : checks availability
AuthenticationService ..> User : registers / authenticates

note right of BookingService
  A booking can be confirmed only if
  no other CONFIRMED booking for the
  same room and date overlaps its
  requested time interval.
end note

@enduml
```

## 2. Classes and Responsibilities

- **User:** Represents a registered person. Stores the user's ID, name, email, and password hash. A user can view available rooms, make bookings, and cancel their own bookings.
- **Administrator:** A specialized type of `User`. In addition to normal user capabilities, an administrator can add, update, and remove rooms.
- **Room:** Represents a room that can be reserved. It stores its ID, name, capacity, and location.
- **Booking:** Represents one reservation. It stores the booking ID, date, start time, end time, and current status.
- **BookingService:** Coordinates room availability and booking operations. It checks for time conflicts before a booking is confirmed.
- **AuthenticationService:** Handles registration and login. Passwords should be securely hashed; the plain-text password should never be stored.
- **BookingStatus:** An enumeration that defines the possible booking states: `PENDING`, `CONFIRMED`, and `CANCELLED`.

## 3. Relationships and Multiplicities

| Relationship | Multiplicity | Meaning |
|---|---|---|
| `Administrator` inherits from `User` | Generalization | An administrator is also a user and inherits the user operations. |
| `User` — `Booking` | `1` to `0..*` | Every booking belongs to exactly one user. A user may have zero or many bookings. |
| `Room` — `Booking` | `1` to `0..*` | Every booking reserves exactly one room. A room may have zero or many bookings over time. |
| `Booking` — `BookingStatus` | One status per booking | Each booking has one current status. |
| `User` — `BookingService` | Dependency | Users request booking operations through the service. |
| `Administrator` — `Room` | Dependency | Administrators manage room records. |
| `BookingService` — `Booking` / `Room` | Dependency | The service creates bookings and checks room availability. |
| `AuthenticationService` — `User` | Dependency | The service registers and authenticates users. |

The associations from `User` and `Room` to `Booking` are ordinary associations, not compositions: a booking references one user and one room, but deleting a room or user should be handled by an explicit application policy rather than assumed to cascade automatically.

## 4. Enforcing the No-Overlap Rule

The rule is:

> A room must not have two overlapping bookings whose status is `CONFIRMED` on the same date.

For a requested interval `[newStart, newEnd)` and an existing confirmed interval `[existingStart, existingEnd)`, the intervals overlap when:

```text
newStart < existingEnd AND existingStart < newEnd
```

Using a half-open interval means a booking ending at 10:00 does not conflict with another booking starting at 10:00.

The `BookingService` should enforce the rule when creating or confirming a booking:

1. Validate that the start time is earlier than the end time.
2. Find bookings for the same room and date with status `CONFIRMED`.
3. Check each matching booking using the overlap condition above.
4. If an overlap exists, reject the request and do not confirm the new booking.
5. Otherwise, create or update the booking as `CONFIRMED`.

**Important:** The check and the confirmation must be performed atomically in the database (for example, within a transaction using an appropriate room-level lock or database constraint where supported). Otherwise, two simultaneous requests could both pass the check before either one is saved. Cancelled and pending bookings do not block a confirmed booking under the stated rule.

## 5. Design Notes

- `Date` and `LocalTime` are used for the booking date and local start/end times.
- `passwordHash` is stored instead of a plain-text password.
- The `BookingService` centralizes the overlap rule so that all booking creation and confirmation paths apply the same validation.
- The model allows multiple bookings for a room over time while preventing overlapping confirmed reservations.


## 2. Google Gemini
# Room Booking Application — UML Class Diagram (PlantUML)

This document presents a logically consistent UML class diagram for a **Room Booking Application**, complete with PlantUML source code, class explanations, relationship multiplicities, and overlap-prevention logic.

---

## 1. Complete PlantUML Source Code

```plantuml
@startuml RoomBookingApplication

skinparam classAttributeIconSize 0
skinparam monochrome true
skinparam shadowing false

enum BookingStatus {
  PENDING
  CONFIRMED
  CANCELLED
}

class User {
  - userId: String
  - name: String
  - email: String
  - passwordHash: String
  + register(name: String, email: String, password: String): boolean
  + login(email: String, password: String): boolean
  + viewAvailableRooms(date: Date, startTime: Time, endTime: Time): List<Room>
  + bookRoom(room: Room, date: Date, startTime: Time, endTime: Time): Booking
  + cancelBooking(bookingId: String): boolean
}

class Administrator {
  + addRoom(room: Room): boolean
  + updateRoom(roomId: String, name: String, capacity: int, location: String): boolean
  + removeRoom(roomId: String): boolean
}

class Room {
  - roomId: String
  - name: String
  - capacity: int
  - location: String
  + isAvailable(date: Date, startTime: Time, endTime: Time): boolean
  + getBookingsForDate(date: Date): List<Booking>
}

class Booking {
  - bookingId: String
  - date: Date
  - startTime: Time
  - endTime: Time
  - status: BookingStatus
  + confirm(): void
  + cancel(): void
  + overlapsWith(other: Booking): boolean
}

' Inheritance
User <|-- Administrator

' Associations & Multiplicities
User "1" -- "0..*" Booking : makes >
Room "1" -- "0..*" Booking : is reserved in >
Administrator "1" ..> "0..*" Room : manages >
Booking --> "1" BookingStatus : has status

@enduml
```

---

## 2. Explanation of Classes, Attributes & Methods

### `BookingStatus` (Enumeration)
* **Purpose:** Restricts a booking's lifecycle to valid, predefined states.
* **Values:** `PENDING`, `CONFIRMED`, `CANCELLED`.

### `User`
* **Attributes:** `userId` (`String`), `name` (`String`), `email` (`String`), `passwordHash` (`String`).
* **Methods:**
  * `register(...)` / `login(...)`: Account creation and authentication.
  * `viewAvailableRooms(...)`: Filters rooms that have no conflicting confirmed bookings for the requested time slot.
  * `bookRoom(...)`: Attempts to create a booking for a specific room, date, and time range.
  * `cancelBooking(bookingId)`: Cancels an existing booking belonging to the user.

### `Administrator`
* **Inheritance:** Extends `User`, so administrators automatically inherit standard user capabilities (register, log in, view rooms, book/cancel rooms).
* **Methods:**
  * `addRoom(room)`: Adds a new room to the system.
  * `updateRoom(...)`: Modifies an existing room's details (name, capacity, location).
  * `removeRoom(roomId)`: Removes a room from the system.

### `Room`
* **Attributes:** `roomId` (`String`), `name` (`String`), `capacity` (`int`), `location` (`String`).
* **Methods:**
  * `isAvailable(date, startTime, endTime)`: Checks whether the room is free of overlapping confirmed bookings during the requested window.
  * `getBookingsForDate(date)`: Returns all bookings scheduled for that room on a given date.

### `Booking`
* **Attributes:** `bookingId` (`String`), `date` (`Date`), `startTime` (`Time`), `endTime` (`Time`), `status` (`BookingStatus`).
* **Methods:**
  * `confirm()`: Transitions the booking status to `CONFIRMED` (after verifying no overlap exists).
  * `cancel()`: Transitions the booking status to `CANCELLED`.
  * `overlapsWith(other)`: Compares the date and time intervals of two bookings to determine if they conflict.

---

## 3. Relationships and Multiplicities

| Relationship | Type | Multiplicity | Explanation |
| :--- | :--- | :--- | :--- |
| `User` `<\|--` `Administrator` | Inheritance (Generalization) | — | An `Administrator` **is a** specialized `User` with room-management privileges. |
| `User` `--` `Booking` | Association | `1` to `0..*` | Each booking belongs to **exact one** `User`. A `User` can have **zero or many** bookings. |
| `Room` `--` `Booking` | Association | `1` to `0..*` | Each booking is for **exact one** `Room`. A `Room` can have **zero or many** bookings over time. |
| `Administrator` `..>` `Room` | Dependency | `1` to `0..*` | An `Administrator` manages (creates, updates, removes) rooms. |
| `Booking` `-->` `BookingStatus` | Association | `*` to `1` | Each `Booking` has exactly one status from `BookingStatus`. |

---

## 4. Enforcing the Overlapping-Booking Restriction

A room cannot have two **overlapping confirmed** bookings. To enforce this reliably:

### A. Overlap Condition (Application Logic)
Two bookings $A$ and $B$ for the same `roomId` and `date` overlap if and only if:

$$A.\text{startTime} < B.\text{endTime} \quad \text{AND} \quad A.\text{endTime} > B.\text{startTime}$$

*(Using strict inequalities `<` and `>` allows back-to-back bookings, such as 10:00–11:00 followed by 11:00–12:00.)*

### B. Validation Before Confirmation
1. Ensure `startTime < endTime` for the requested booking.
2. Query all existing bookings for the same `roomId` and `date` where `status == CONFIRMED`.
3. If any existing booking satisfies `existing.overlapsWith(newBooking)`, reject the booking or prevent `confirm()` from succeeding.

### C. Preventing Race Conditions (Database Level)
Application-level checks alone can fail if two users book the same room at the exact same millisecond. To guarantee integrity in production:
* Wrap the check-and-insert/confirm step inside a **database transaction** with proper locking or isolation.
* Use a database-level exclusion constraint where supported (for example, PostgreSQL's `EXCLUDE USING gist` on `(room_id WITH =, time_range WITH &&) WHERE (status = 'CONFIRMED')`).

## 3. Claude
# Room Booking Application: UML Class Diagram

## PlantUML Source Code

```plantuml
@startuml
skinparam classAttributeIconSize 0
hide circle

class User {
  - userId : int
  - name : String
  - email : String
  - passwordHash : String
  + getUserId() : int
  + verifyPassword(password : String) : boolean
}

class Administrator {
}

class Room {
  - roomId : int
  - name : String
  - capacity : int
  - location : String
  - active : boolean
  + updateDetails(name : String, capacity : int, location : String) : void
  + deactivate() : void
  + isActive() : boolean
}

class Booking {
  - bookingId : int
  - date : LocalDate
  - startTime : LocalTime
  - endTime : LocalTime
  - status : BookingStatus
  + cancel() : void
  + overlaps(date : LocalDate, start : LocalTime, end : LocalTime) : boolean
}

enum BookingStatus {
  CONFIRMED
  CANCELLED
}

class AuthService {
  + register(name : String, email : String, password : String) : User
  + login(email : String, password : String) : User
}

class RoomService {
  + viewAvailableRooms(date : LocalDate, start : LocalTime, end : LocalTime) : List<Room>
  + addRoom(admin : Administrator, name : String, capacity : int, location : String) : Room
  + updateRoom(admin : Administrator, roomId : int, name : String, capacity : int, location : String) : void
  + removeRoom(admin : Administrator, roomId : int) : void
}

class BookingService {
  + bookRoom(user : User, room : Room, date : LocalDate, start : LocalTime, end : LocalTime) : Booking
  + cancelBooking(user : User, bookingId : int) : void
  + isRoomAvailable(room : Room, date : LocalDate, start : LocalTime, end : LocalTime) : boolean
}

User <|-- Administrator
User "1" -- "0..*" Booking : makes >
Room "1" -- "0..*" Booking : has >
Booking ..> BookingStatus

AuthService ..> User : creates / authenticates
RoomService ..> Room : manages
RoomService ..> Administrator : authorizes
RoomService ..> BookingService : checks availability
BookingService ..> Booking : creates / cancels
BookingService ..> User
BookingService ..> Room
@enduml
```

## Classes

| Class | Purpose |
|---|---|
| `User` | A registered person who can log in, view rooms, book and cancel |
| `Administrator` | A `User` who can also add, update and remove rooms |
| `Room` | A bookable room |
| `Booking` | A reservation of one room by one user for a time slot |
| `BookingStatus` | Whether a booking is `CONFIRMED` or `CANCELLED` |
| `AuthService` | Registration and login |
| `RoomService` | Viewing available rooms and managing rooms |
| `BookingService` | Booking, cancelling and availability checks |

## Relationships and Multiplicities

| Relationship | Meaning |
|---|---|
| `Administrator` inherits `User` | An administrator has all user data and abilities |
| `User` 1 to 0..* `Booking` | A user can have many bookings; each booking has exactly one user |
| `Room` 1 to 0..* `Booking` | A room can have many bookings; each booking has exactly one room |
| Dashed arrows | One class uses another |

**Design choice:** removing a room deactivates it, so old bookings still belong to a room. Future confirmed bookings should be cancelled, or removal refused.

## Preventing Overlapping Bookings

Two time slots overlap when they are for the same room and date, and:

```text
newStart < existingEnd AND newEnd > existingStart
```

`BookingService.bookRoom()` should:

1. Check that the room is active and `startTime < endTime`.
2. Start a database transaction.
3. Lock the room's row, so two requests for the same room are handled one at a time.
4. Search that room's `CONFIRMED` bookings on that date for an overlap.
5. If one exists, reject the request. Otherwise, save the new booking as `CONFIRMED`.
6. Commit the transaction.

- Cancelled bookings are ignored.
- Back-to-back bookings are allowed, such as 10:00–11:00 and 11:00–12:00.
- A booking cannot cross midnight in this model.
- Checking only in the user interface is not enough, because two users could book at the same moment. A database constraint, such as a PostgreSQL exclusion constraint, can add further protection.
- A user should only be able to cancel their own booking.



