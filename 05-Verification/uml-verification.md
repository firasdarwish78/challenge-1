## Task 5: Room Booking UML Class Diagram
 
**How checked:** PlantUML checked the syntax, the rendered image was viewed, and the overlap condition was tested on six time cases.
 
**Result:** The syntax check and all six cases passed.
 
**Errors or hallucinations:** No syntax errors found. Design gaps remain:
 
- `Room` and `Booking` do not list all the getters an implementation would need.
- No rule rejects bookings in the past or a room capacity of zero or less.
- The database locking and PostgreSQL suggestion were not implemented or tested.
 
