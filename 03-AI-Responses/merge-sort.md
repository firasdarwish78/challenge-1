
# Merge Sort – AI Responses

## 1. ChatGPT
# Merge Sort Algorithm – Step-by-Step Explanation

## 1. What is Merge Sort?

**Merge Sort** is a sorting algorithm that arranges elements in ascending or descending order.

It uses a technique called **Divide and Conquer**.

The main idea is:

1. Divide the original array into smaller arrays.
2. Continue dividing until each array contains only one element.
3. Merge the smaller arrays together in the correct sorted order.
4. Repeat until you obtain one completely sorted array.

A single-element array is already sorted, so we use these arrays as the starting point for merging.

## 2. Understanding Divide and Conquer

Divide and Conquer means solving a big problem by breaking it into smaller, easier problems.

Merge Sort uses three main operations:

- **Divide:** Split the array into two halves.
- **Conquer:** Continue splitting until every part has one element.
- **Combine:** Merge the parts back together in sorted order.

## 3. Example: Sorting the Given Array

Our original array is:

```text
[38, 12, 27, 43, 9, 31, 18, 25]
```

We want to sort it from smallest to largest.

### Part A – Division Steps

We repeatedly divide the array into two halves.

#### Step 1: First division

```text
[38, 12, 27, 43, 9, 31, 18, 25]
              /       \
             /         \
    [38, 12, 27, 43]  [9, 31, 18, 25]
```

#### Step 2: Second division

Divide each half again:

```text
[38, 12, 27, 43]       [9, 31, 18, 25]
       /    \                 /    \
      /      \               /      \
 [38, 12]  [27, 43]     [9, 31]  [18, 25]
```

#### Step 3: Third division

Divide each remaining part:

```text
[38, 12]  [27, 43]  [9, 31]  [18, 25]
   / \       / \      / \       / \
 38  12    27  43    9  31    18  25
```

#### Step 4: Division completed

Now every array contains only one element:

```text
[38] [12] [27] [43] [9] [31] [18] [25]
```

Division is complete because each part contains only one element. A one-element array is already sorted.

### Part B – Merging Steps

Now we start combining the elements.

**Important:** Compare the first remaining element of each part and take the smaller one. Continue until all elements have been placed in the merged array.

#### Step 1: Merge the single-element arrays

Compare each pair:

- Compare 38 and 12 → 12 is smaller.
- Compare 27 and 43 → 27 is smaller.
- Compare 9 and 31 → 9 is smaller.
- Compare 18 and 25 → 18 is smaller.

Result:

```text
[12, 38]  [27, 43]  [9, 31]  [18, 25]
```

#### Step 2: Merge the first two pairs

First comparison:

```text
[12, 38] + [27, 43]
```

Compare:

1. 12 vs 27 → take 12.
2. 38 vs 27 → take 27.
3. 38 vs 43 → take 38.
4. 43 remains → take 43.

Result:

```text
[12, 27, 38, 43]
```

Second comparison:

```text
[9, 31] + [18, 25]
```

Compare:

1. 9 vs 18 → take 9.
2. 31 vs 18 → take 18.
3. 31 vs 25 → take 25.
4. 31 remains → take 31.

Result:

```text
[9, 18, 25, 31]
```

After Step 2:

```text
[12, 27, 38, 43]    [9, 18, 25, 31]
```

#### Step 3: Final merge

Now merge the two sorted arrays:

```text
[12, 27, 38, 43] + [9, 18, 25, 31]
```

Compare every element:

| Comparison | Selected element |
|---|---:|
| 12 vs 9 | 9 |
| 12 vs 18 | 12 |
| 27 vs 18 | 18 |
| 27 vs 25 | 25 |
| 27 vs 31 | 27 |
| 38 vs 31 | 31 |
| 38 vs 43 | 38 |
| 43 (remaining) | 43 |

The final sorted array is:

```text
[9, 12, 18, 25, 27, 31, 38, 43]
```

## 4. Complete Division and Merging Overview

### Division (top to bottom)

```text
                         [38, 12, 27, 43, 9, 31, 18, 25]
                                      /       \
                                     /         \
                      [38, 12, 27, 43]       [9, 31, 18, 25]
                          /       \               /       \
                         /         \             /         \
                    [38, 12]     [27, 43]     [9, 31]    [18, 25]
                     /   \        /   \        /   \       /   \
                   [38] [12]    [27] [43]    [9] [31]   [18] [25]
```

### Merging (bottom to top)

```text
                   [38] [12]    [27] [43]    [9] [31]   [18] [25]
                     \   /        \   /        \   /       \   /
                    [12, 38]     [27, 43]     [9, 31]    [18, 25]
                         \          /              \         /
                          \        /                \       /
                     [12, 27, 38, 43]          [9, 18, 25, 31]
                                  \                /
                                   \              /
                       [9, 12, 18, 25, 27, 31, 38, 43]
```

## 5. Time Complexity

Time complexity describes how the execution time of an algorithm grows when the input size increases.

Merge Sort has the same time complexity in all three cases:

| Case | Time complexity | Explanation |
|---|---|---|
| Best case | `O(n log n)` | Even if the array is already sorted, Merge Sort still divides and merges it. |
| Average case | `O(n log n)` | The algorithm performs the same general process. |
| Worst case | `O(n log n)` | The number of division levels and the merging work remain similar. |

### What do `n` and `log n` mean?

- `n`: The number of elements in the array.
- `log n`: The number of times the array can be divided approximately in half until reaching single elements.

For example, with 8 elements:

```text
log₂(8) = 3
```

There are 3 levels of division.

Therefore:

```text
O(n log n) = O(8 × 3)
```

## 6. Space Complexity

The space complexity of Merge Sort is:

```text
O(n)
```

**Why?**

Merge Sort needs additional memory to store temporary arrays while merging elements.

For example, when sorting 8 elements, extra storage is needed to help combine the smaller arrays into larger sorted arrays.

Therefore, its auxiliary space complexity is `O(n)`.

## 7. Why Is Merge Sort Useful?

Merge Sort is useful because:

1. **Efficient:** It has `O(n log n)` time complexity, even in the worst case.
2. **Reliable:** Its performance does not depend heavily on the initial order of the elements.
3. **Stable:** Equal elements keep their original relative order when the merge is implemented correctly.
4. **Good for large data:** It works well with large datasets.
5. **Useful for linked lists:** It can sort linked lists efficiently.

## 8. Quick Revision

| Question | Answer |
|---|---|
| Which technique does Merge Sort use? | Divide and Conquer |
| What happens during division? | The array is divided into smaller parts. |
| When does division stop? | When every part has one element. |
| What happens during merging? | Elements are compared and combined in sorted order. |
| Best-case complexity? | `O(n log n)` |
| Average-case complexity? | `O(n log n)` |
| Worst-case complexity? | `O(n log n)` |
| Space complexity? | `O(n)` |
| Is Merge Sort stable? | Yes, when implemented correctly. |

## Conclusion

Merge Sort follows a simple process:

**Divide → Divide → Divide → Merge → Merge → Merge**

First, break the array into single elements. Then combine them in sorted order until you get one completely sorted array.


## 2. Google Gemini
# Merge Sort Algorithm

Welcome! This guide provides a clear, beginner-friendly explanation of the **Merge Sort** algorithm, designed for first-year software engineering students.

To see how it works in action, we will trace the following example array step by step:

```text
[38, 12, 27, 43, 9, 31, 18, 25]
```

---

## 1. What is Merge Sort?

**Merge Sort** is a popular and efficient sorting algorithm that takes an unsorted list (or array) of elements and rearranges them in order (typically from smallest to largest). 

Instead of trying to sort the whole list at once, Merge Sort breaks the list down into tiny, manageable pieces, sorts those tiny pieces, and then carefully combines them back together in the correct order.

---

## 2. The Divide-and-Conquer Approach

Merge Sort is built on a problem-solving strategy called **Divide and Conquer**. It works in three main phases:

1. **Divide:** Split the current array into two equal (or nearly equal) halves. Keep doing this until each sub-array has only **1 element** left. *(Why 1? Because a list with just one item is already sorted by definition!)*
2. **Conquer:** Recursively sort the smaller sub-arrays. (In Merge Sort, the actual sorting happens as we put them back together).
3. **Combine (Merge):** Take two sorted sub-arrays and merge them into a single, larger sorted array by comparing their elements one by one from left to right.

---

## 3. Step-by-Step Division (Splitting the Array)

Let's start with our array of 8 elements and divide it in half repeatedly until every element is by itself.

**Initial Array:**
`[38, 12, 27, 43, 9, 31, 18, 25]`

### Level 1: Split into two halves of 4 elements
* Left half: `[38, 12, 27, 43]`
* Right half: `[9, 31, 18, 25]`

### Level 2: Split each half into parts of 2 elements
* `[38, 12, 27, 43]` splits into:
  * `[38, 12]`
  * `[27, 43]`
* `[9, 31, 18, 25]` splits into:
  * `[9, 31]`
  * `[18, 25]`

### Level 3: Split each pair into single elements (1 element each)
* `[38, 12]` splits into `[38]` and `[12]`
* `[27, 43]` splits into `[27]` and `[43]`
* `[9, 31]` splits into `[9]` and `[31]`
* `[18, 25]` splits into `[18]` and `[25]`

**Result of Division Phase:**
We now have 8 individual sorted sub-arrays:
`[38]`, `[12]`, `[27]`, `[43]`, `[9]`, `[31]`, `[18]`, `[25]`

---

## 4. Step-by-Step Merging (Combining in Sorted Order)

Now we work backwards, merging pairs of sorted sub-arrays together. To merge two arrays, we always compare their smallest unpicked elements (the ones at the front of each sub-array) and place the smaller one into the new merged array.

### Level 1: Merge single elements into sorted pairs (size 2)

1. **Merge `[38]` and `[12]`:**
   * Compare `38` and `12` $\rightarrow$ `12` is smaller.
   * Remaining element is `38`.
   * **Result:** `[12, 38]`

2. **Merge `[27]` and `[43]`:**
   * Compare `27` and `43` $\rightarrow$ `27` is smaller.
   * Remaining element is `43`.
   * **Result:** `[27, 43]`

3. **Merge `[9]` and `[31]`:**
   * Compare `9` and `31` $\rightarrow$ `9` is smaller.
   * Remaining element is `31`.
   * **Result:** `[9, 31]`

4. **Merge `[18]` and `[25]`:**
   * Compare `18` and `25` $\rightarrow$ `18` is smaller.
   * Remaining element is `25`.
   * **Result:** `[18, 25]`

---

### Level 2: Merge sorted pairs into sorted groups of 4

1. **Merge `[12, 38]` and `[27, 43]`:**
   * Compare `12` and `27` $\rightarrow$ pick `12`. Merged: `[12]`
   * Compare `38` and `27` $\rightarrow$ pick `27`. Merged: `[12, 27]`
   * Compare `38` and `43` $\rightarrow$ pick `38`. Merged: `[12, 27, 38]`
   * Remaining element is `43` $\rightarrow$ pick `43`. Merged: `[12, 27, 38, 43]`
   * **Result:** `[12, 27, 38, 43]`

2. **Merge `[9, 31]` and `[18, 25]`:**
   * Compare `9` and `18` $\rightarrow$ pick `9`. Merged: `[9]`
   * Compare `31` and `18` $\rightarrow$ pick `18`. Merged: `[9, 18]`
   * Compare `31` and `25` $\rightarrow$ pick `25`. Merged: `[9, 18, 25]`
   * Remaining element is `31` $\rightarrow$ pick `31`. Merged: `[9, 18, 25, 31]`
   * **Result:** `[9, 18, 25, 31]`

---

### Level 3: Merge the two sorted halves into the final array (size 8)

**Merge `[12, 27, 38, 43]` and `[9, 18, 25, 31]`:**
* Compare `12` and `9` $\rightarrow$ pick `9`. Merged: `[9]`
* Compare `12` and `18` $\rightarrow$ pick `12`. Merged: `[9, 12]`
* Compare `27` and `18` $\rightarrow$ pick `18`. Merged: `[9, 12, 18]`
* Compare `27` and `25` $\rightarrow$ pick `25`. Merged: `[9, 12, 18, 25]`
* Compare `27` and `31` $\rightarrow$ pick `27`. Merged: `[9, 12, 18, 25, 27]`
* Compare `38` and `31` $\rightarrow$ pick `31`. Merged: `[9, 12, 18, 25, 27, 31]`
* First array is empty! Copy the remaining elements from the first array (`38`, `43`).
* **Result:** `[9, 12, 18, 25, 27, 31, 38, 43]`

---

## 5. Final Sorted Array

```text
[9, 12, 18, 25, 27, 31, 38, 43]
```

---

## 6. Time Complexity

Merge Sort is very predictable because it always divides the array in half and merges all elements at every level, regardless of how the data is initially arranged.

| Case | Time Complexity | Explanation |
| :--- | :--- | :--- |
| **Best Case** | $O(n \log n)$ | Even if the array is already sorted, it still splits and merges every element. |
| **Average Case** | $O(n \log n)$ | For a randomly ordered array, it performs $\log n$ levels of division and $n$ work per level to merge. |
| **Worst Case** | $O(n \log n)$ | Even if the array is in reverse order, the performance does not degrade. |

---

## 7. Space Complexity

* **Space Complexity:** $O(n)$

Because Merge Sort creates temporary arrays to hold the left and right halves during the merging process, it requires extra memory proportional to the size of the input array ($n$). It is **not** an in-place sorting algorithm.

---

## 8. Why is Merge Sort Useful?

* **Guaranteed Performance:** Unlike some algorithms (like Quick Sort) that can slow down to $O(n^2)$ in the worst case, Merge Sort *always* runs in $O(n \log n)$ time.
* **Stability:** It is a **stable** sort, meaning that if two elements have the exact same value, their original relative order is preserved in the sorted output. This is very useful when sorting complex data (like sorting students by grade, while keeping alphabetical order for ties).
* **Great for Large Data & Linked Lists:** It works very well with **Linked Lists** (requiring no extra array copying) and is widely used in **External Sorting**—when data is too huge to fit into a computer's RAM and must be sorted in chunks on a hard drive.

## 3. Claude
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


## Team Observations
##  Team Observations and Overall Comparison

After testing ChatGPT, Google Gemini and Claude on the four assigned tasks, our team compared their responses based on accuracy, clarity, completeness, organization and usefulness.

We observed that all three AI assistants were capable of generating useful results, but there were differences in the way they understood instructions, organized information and presented their solutions.

- **ChatGPT:** Provided structured and understandable explanations, particularly for technical concepts and step-by-step tasks. Its responses were generally easy to follow and useful as a starting point for solving problems.
- **Google Gemini:** Generated relevant answers and offered useful explanations. However, the level of detail and organization varied depending on the task, meaning some responses required additional checking or refinement.
- **Claude:** Produced well-organized, detailed and coherent responses. It followed the requested instructions effectively and presented technical information in a clear way. Its explanations were particularly useful for understanding the tasks and reviewing the generated solutions.

### Overall Winner: Claude

Based on our team's comparison, we selected **Claude as the overall winner** because of its clarity, structured presentation, detailed explanations and ability to address the requirements of the tasks.

We found that Claude offered a strong balance between understanding the instructions and presenting information in an organized and readable format. This made its responses useful across the four different tasks.

However, we also recognized that no AI assistant is completely reliable. The generated answers still require human verification, especially for programming code, regular expressions, algorithm complexity and UML relationships.

### Final Conclusion

This experiment demonstrated that choosing an AI assistant depends on the type of task and the quality of the expected result. Although Claude was our overall preferred tool, ChatGPT and Gemini also provided valuable contributions. We concluded that AI tools should support human work rather than replace critical thinking, testing and independent verification.

