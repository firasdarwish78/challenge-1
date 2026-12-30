# Merge Sort: A Beginner-Friendly Guide
 
Example array used throughout:
 
```
[38, 12, 27, 43, 9, 31, 18, 25]
```
 
## 1. What Is Merge Sort?
 
**Merge Sort** is a sorting algorithm that splits an array into smaller and smaller pieces, then merges those pieces back together in the correct order.
 
## 2. The Divide-and-Conquer Approach
 
Divide and conquer means solving a big problem by breaking it into smaller ones.
 
1. **Divide:** split the array into two halves.
2. **Conquer:** sort each half using Merge Sort again (this is called *recursion*).
3. **Combine:** merge the two sorted halves into one sorted array.
 
The splitting stops when a piece has only **one element**, because one element is already sorted. This stopping point is called the **base case**.
 
## 3. Division Steps
 
**Start**
 
```
[38, 12, 27, 43, 9, 31, 18, 25]
```
 
**Division 1:** split the 8 elements into two groups of 4.
 
```
[38, 12, 27, 43]    [9, 31, 18, 25]
```
 
**Division 2:** split each group of 4 into groups of 2.
 
```
[38, 12]    [27, 43]    [9, 31]    [18, 25]
```
 
**Division 3:** split each group of 2 into single elements.
 
```
[38]  [12]  [27]  [43]  [9]  [31]  [18]  [25]
```
 
Every piece now has one element, so we start merging.
 
> The diagrams show the array level by level to make it easy to follow. A recursive program finishes the whole left half before it starts on the right half. The result is the same.
 
## 4. Merging Steps
 
**The rule:** compare the first unused element of each piece, take the smaller one, and repeat. When one piece runs out, copy the rest of the other.
 
### Level 1: single elements into pairs
 
| Merge | Comparison | Result |
|---|---|---|
| `[38]` + `[12]` | 12 < 38, take 12, then 38 | `[12, 38]` |
| `[27]` + `[43]` | 27 < 43, take 27, then 43 | `[27, 43]` |
| `[9]` + `[31]` | 9 < 31, take 9, then 31 | `[9, 31]` |
| `[18]` + `[25]` | 18 < 25, take 18, then 25 | `[18, 25]` |
 
Array after level 1:
 
```
[12, 38]    [27, 43]    [9, 31]    [18, 25]
```
 
### Level 2: pairs into groups of 4
 
**Merge `[12, 38]` and `[27, 43]`**
 
| Step | Compare | Take | Merged so far |
|---|---|---|---|
| 1 | 12 and 27 | 12 | `[12]` |
| 2 | 38 and 27 | 27 | `[12, 27]` |
| 3 | 38 and 43 | 38 | `[12, 27, 38]` |
| 4 | only 43 left | 43 | `[12, 27, 38, 43]` |
 
**Merge `[9, 31]` and `[18, 25]`**
 
| Step | Compare | Take | Merged so far |
|---|---|---|---|
| 1 | 9 and 18 | 9 | `[9]` |
| 2 | 31 and 18 | 18 | `[9, 18]` |
| 3 | 31 and 25 | 25 | `[9, 18, 25]` |
| 4 | only 31 left | 31 | `[9, 18, 25, 31]` |
 
Array after level 2:
 
```
[12, 27, 38, 43]    [9, 18, 25, 31]
```
 
### Level 3: the final merge
 
**Merge `[12, 27, 38, 43]` and `[9, 18, 25, 31]`**
 
| Step | Compare | Take | Merged so far |
|---|---|---|---|
| 1 | 12 and 9 | 9 | `[9]` |
| 2 | 12 and 18 | 12 | `[9, 12]` |
| 3 | 27 and 18 | 18 | `[9, 12, 18]` |
| 4 | 27 and 25 | 25 | `[9, 12, 18, 25]` |
| 5 | 27 and 31 | 27 | `[9, 12, 18, 25, 27]` |
| 6 | 38 and 31 | 31 | `[9, 12, 18, 25, 27, 31]` |
| 7 | only 38 and 43 left | 38 | `[9, 12, 18, 25, 27, 31, 38]` |
| 8 | only 43 left | 43 | `[9, 12, 18, 25, 27, 31, 38, 43]` |
 
## 5. Final Sorted Array
 
```
[9, 12, 18, 25, 27, 31, 38, 43]
```
 
## 6. Time Complexity
 
| Case | Time complexity |
|---|---|
| Best | **O(n log n)** |
| Average | **O(n log n)** |
| Worst | **O(n log n)** |
 
**Why?**
 
- Halving the array repeatedly creates about **log₂ n** levels. For 8 elements, log₂ 8 = **3** levels.
- At each level, merging handles all **n** elements.
- Total work: **n × log n**.
 
The standard version always splits and merges, even if the array is already sorted. This is why all three cases are the same.
 
## 7. Space Complexity
 
**O(n)**
 
- Merging needs temporary arrays that hold up to **n** elements.
- Recursion also uses **O(log n)** memory on the call stack.
- O(n) is the larger of the two, so it is the overall space complexity.
 
## 8. Why Is Merge Sort Useful?
 
- **Fast on large data:** it stays O(n log n) even in the worst case.
- **Stable:** equal values keep their original order.
- **Good for linked lists:** they can be merged by changing links, without extra arrays.
- **Works with huge files:** data too big for memory can be sorted in chunks and then merged.
 
Its main drawback is that sorting arrays this way needs extra memory.
 
