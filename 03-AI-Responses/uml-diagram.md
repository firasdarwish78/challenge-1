
# Merge Sort – AI Responses

## 1. ChatGPT
Paste the complete ChatGPT response here.

## 2. Google Gemini
Paste the complete Gemini response here.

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



