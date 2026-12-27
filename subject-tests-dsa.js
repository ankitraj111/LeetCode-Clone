/* ==================== ALL 17 STRIVER-180 DSA TOPIC CHAPTERS (NOTES + FAQS + 5 TESTS EACH) ==================== */
(function () {
  'use strict';

  const makeTests = (prefix, companies, specs) =>
    specs.map((spec, ti) => ({
      id: `${prefix}-t${ti + 1}`,
      title: `Test ${ti + 1}: ${spec.title}`,
      difficulty: spec.difficulty || (ti < 2 ? 'Easy-Medium' : ti < 4 ? 'Medium' : 'Hard'),
      companies: spec.companies || companies,
      questions: spec.questions.map((q, qi) => ({
        id: `${prefix}-t${ti + 1}-q${qi + 1}`,
        q: q[0],
        options: q[1],
        ans: q[2],
        exp: q[3],
        company: q[4] || companies[qi % companies.length]
      }))
    }));

  // Helper to build a rich 5-test set for a Striver-180 DSA module from crisp pattern specs
  function buildDsaChapter(cfg) {
    return {
      id: cfg.id,
      category: 'Striver-180 DSA',
      name: cfg.name,
      short: cfg.short,
      color: cfg.color,
      companies: cfg.companies,
      summary: cfg.summary,
      dsaModule: cfg.dsaModule,
      notes: cfg.notes,
      faqs: cfg.faqs,
      tests: makeTests(cfg.id, cfg.companies, cfg.tests)
    };
  }

  window.SUBJECT_DSA_CHAPTERS = [
    buildDsaChapter({
      id: 'dsa-arrays', name: 'Arrays (Striver-180)', short: 'ARR', color: '#ffa116', dsaModule: 'Arrays',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Moore Voting, Kadane, Dutch National Flag, 3Sum/4Sum, Next Permutation, Trapping Rainwater, Inversions.',
      notes: `<h3>Core Patterns</h3><ul>
        <li><strong>Linear Scan:</strong> Boyer-Moore Voting (<code>&gt; n/2</code> and <code>&gt; n/3</code>), Kadane's Algorithm, Max Product Subarray (track both <code>min</code> &amp; <code>max</code>).</li>
        <li><strong>Two Pointers:</strong> Dutch National Flag (0/1/2 sort), 3Sum/4Sum (sort + skip duplicates), Next Permutation, Trapping Rainwater.</li>
        <li><strong>Divide &amp; Conquer:</strong> Merge Sort counting for Inversions (<code>arr[i] &gt; arr[j]</code>) and Reverse Pairs (<code>arr[i] &gt; 2*arr[j]</code>).</li>
      </ul><div class="st-note-tip"><strong>Trap:</strong> Watch for 32-bit integer overflow in <code>2 * nums[j]</code> and negative numbers flipping min/max product!</div>`,
      faqs: [
        { q: 'How does Boyer-Moore Voting guarantee finding the majority element in O(1) space?', a: 'Pair each occurrence of the majority element with a distinct non-majority element and cancel them. Because the majority appears > n/2 times, it is guaranteed to survive with count > 0. Verify in a second pass if existence is not guaranteed.', companies: ['Apple', 'Google', 'Amazon'], diff: 'Easy' },
        { q: 'Why do you track both current max and min in Maximum Product Subarray?', a: 'Multiplying by a negative number flips the smallest (most negative) product into the largest product.', companies: ['Amazon', 'Meta', 'Apple'], diff: 'Medium' },
        { q: 'Explain the 3 steps of Next Permutation in O(n) time and O(1) space.', a: '1) Scan from right for first pivot index i where nums[i] < nums[i+1]. 2) Swap nums[i] with smallest element > nums[i] on its right. 3) Reverse suffix nums[i+1..n-1].', companies: ['Google', 'Meta', 'Apple'], diff: 'Medium' }
      ],
      tests: [
        { title: 'Linear Scan & Voting', questions: [
          ['Time & space complexity of Boyer-Moore Majority Element-I?', ['O(n log n), O(1)', 'O(n), O(1)', 'O(n), O(n)', 'O(n²), O(1)'], 1, 'Single pass with candidate and counter.', 'Apple'],
          ['In Kadane’s Algorithm, all elements are negative [-5, -2, -8]. What is the answer?', ['0', '-2', '-5', '-15'], 1, 'Pick the least negative single element (-2).', 'Amazon'],
          ['At most how many elements can appear strictly more than ⌊n/3⌋ times?', ['1', '2', '3', '4'], 1, 'Three elements would exceed n.', 'Google']
        ]},
        { title: 'Dutch Flag & Two Pointers', questions: [
          ['Dutch National Flag algorithm sorts 0s, 1s, 2s in how many passes?', ['1 pass, O(1) space', '2 passes, O(n) space', 'log n passes', '3 passes'], 0, 'Three pointers: low, mid, high.', 'Meta'],
          ['Best optimal time complexity for 3Sum (excluding output)?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(n³)'], 2, 'Sort + fix i + two pointers l, r.', 'Apple'],
          ['Optimal space complexity for Trapping Rainwater using two pointers?', ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'], 3, 'Track leftMax and rightMax on the fly.', 'Google']
        ]},
        { title: 'Next Permutation & Merging', questions: [
          ['Next permutation of [3, 2, 1] is:', ['[1, 2, 3]', '[2, 3, 1]', '[3, 1, 2]', '[1, 3, 2]'], 0, 'Fully descending wraps to sorted ascending.', 'Amazon'],
          ['Gap method (Shell sort style) merges two sorted arrays in:', ['O(n+m) space', 'O(1) extra space', 'O(n²) space', 'O(nm) space'], 1, 'Compares elements gap distance apart in-place.', 'Apple'],
          ['Maximum Product Subarray uses two variables (maxProd, minProd) because:', ['Zeros occur', 'Negative × Negative becomes Positive', 'Sorting fails', 'Overflow'], 1, 'Negatives swap max and min.', 'Meta']
        ]},
        { title: 'Divide & Conquer Counting', questions: [
          ['Optimal algorithm to count Inversions in O(n log n)?', ['Insertion sort', 'Modified Merge Sort', 'Binary Search', 'BFS'], 1, 'When right[j] < left[i], add (mid - i + 1).', 'Google'],
          ['In Reverse Pairs (nums[i] > 2*nums[j]), avoid overflow by:', ['Using float', 'Casting to 64-bit long long', 'Using modulo', 'Skipping negatives'], 1, '2 * INT_MAX overflows 32-bit int.', 'Amazon'],
          ['Space complexity of Merge Sort counting inversions?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'Temporary merge array of size n.', 'Apple']
        ]},
        { title: 'FAANG Hard Array Drill', questions: [
          ['Optimal time complexity for 4Sum?', ['O(n²)', 'O(n³)', 'O(n⁴)', 'O(n log n)'], 1, 'Two outer loops + two-pointer inner sweep.', 'Meta'],
          ['In DNF sort, when nums[mid] == 2, after swapping mid & high, what do you do with mid?', ['Increment mid', 'Do NOT increment mid', 'Reset mid to 0', 'Decrement mid'], 1, 'The swapped element from high is still uninspected.', 'Apple'],
          ['Water trapped at index i equals:', ['max(L, R) - h[i]', 'min(leftMax, rightMax) - h[i]', 'L + R - h[i]', 'h[i] - min(L, R)'], 1, 'Bounded by the shorter surrounding wall.', 'Google']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-hashing', name: 'Hashing (Striver-180)', short: 'HSH', color: '#4da6ff', dsaModule: 'Hashing',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Two Sum, Longest Consecutive Sequence, Prefix Sum = K, Subarray XOR = K.',
      notes: `<h3>Core Patterns</h3><ul>
        <li><strong>Complement Map:</strong> Store seen values/indices for O(1) lookup (<code>Two Sum</code>).</li>
        <li><strong>Sequence Start Check:</strong> Insert into HashSet; only expand when <code>num - 1</code> is NOT present → O(n) total!</li>
        <li><strong>Prefix Sum / XOR Frequency Map:</strong> Seed <code>map[0] = 1</code> for count, or <code>map[0] = -1</code> for max length.</li>
      </ul>`,
      faqs: [
        { q: 'Why is Longest Consecutive Sequence O(n) even with an inner while loop?', a: 'Because the inner loop only runs for sequence starters (where num - 1 is missing from the HashSet), so each element is visited at most twice.', companies: ['Google', 'Apple', 'Meta'], diff: 'Medium' },
        { q: 'Why seed prefix XOR map with {0: 1}?', a: 'If the prefix XOR from index 0..i itself equals K, then (prefix ^ K) == 0, which matches the empty prefix before index 0.', companies: ['Amazon', 'Google'], diff: 'Medium' }
      ],
      tests: [
        { title: 'Complement & HashSet', questions: [
          ['Optimal time & space for unsorted Two Sum?', ['O(n log n), O(1)', 'O(n), O(n)', 'O(n²), O(1)', 'O(1), O(n)'], 1, 'HashMap stores value → index.', 'Apple'],
          ['In Longest Consecutive Sequence, start counting from x only when:', ['x + 1 is in set', 'x - 1 is NOT in set', 'x is even', 'x > 0'], 1, 'Prevents redundant re-traversal.', 'Google'],
          ['Average lookup time in a hash table?', ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'], 1, 'With good hash function and load factor.', 'Amazon']
        ]},
        { title: 'Prefix Sum Patterns', questions: [
          ['Count Subarrays with Sum K works with negative numbers when using:', ['Sliding window only', 'Prefix Sum + HashMap', 'Greedy', 'Sorting'], 1, 'Negatives break sliding-window monotonicity.', 'Meta'],
          ['When finding longest subarray with sum K, if prefixSum already exists in map:', ['Overwrite it', 'Keep the EARLIEST index', 'Delete it', 'Sort map'], 1, 'Earliest index maximizes subarray length.', 'Apple'],
          ['Initial map entry for counting subarrays with sum K:', ['{0: 0}', '{0: 1}', '{-1: 0}', '{k: 1}'], 1, 'Handles subarrays starting at index 0.', 'Google']
        ]},
        { title: 'Prefix XOR Mastery', questions: [
          ['If prefix[i] ^ prefix[j] == K, then prefix[j] equals:', ['prefix[i] + K', 'prefix[i] ^ K', 'prefix[i] & K', 'K - prefix[i]'], 1, 'XOR is its own inverse.', 'Amazon'],
          ['What is X ^ X?', ['X', '1', '0', '-1'], 2, 'Any value XORed with itself is 0.', 'Apple'],
          ['Time complexity for Count Subarrays with XOR K?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(k)'], 2, 'Single pass with frequency map.', 'Meta']
        ]},
        { title: 'Collisions & Internals', questions: [
          ['Worst-case lookup time of a poorly hashed unordered_map?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'All keys colliding into one bucket.', 'Google'],
          ['What triggers rehashing in a hash map?', ['Load factor exceeds threshold', 'Key is negative', 'Map has 1 item', 'Deleting a key'], 0, 'Resizes buckets to maintain O(1) amortized ops.', 'Apple'],
          ['Best data structure for deterministic O(log n) worst-case lookup?', ['HashMap', 'Balanced BST (Red-Black Tree)', 'Stack', 'Queue'], 1, 'Avoids hash-collision DoS worst case.', 'Amazon']
        ]},
        { title: 'FAANG Edge Cases', questions: [
          ['Two Sum with duplicate numbers [3,3], target=6: avoid reusing same element by:', ['Checking map BEFORE inserting current element', 'Sorting', 'Skipping index 0', 'Using Set only'], 0, 'Prevents matching index i with itself.', 'Apple'],
          ['Longest subarray with sum K with ONLY positives can be solved in O(1) space via:', ['Heap', 'Two Pointers / Sliding Window', 'Stack', 'Trie'], 1, 'Monotonic sum allows shrinking left pointer.', 'Google'],
          ['Zero-sum subarray exists if:', ['All positive', 'A prefix sum repeats or equals 0', 'Array is sorted', 'Length is odd'], 1, 'Repeating prefix sum means intermediate elements sum to 0.', 'Meta']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-bs', name: 'Binary Search (Striver-180)', short: 'BS', color: '#2cbb5d', dsaModule: 'Binary Search',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Rotated Array, Single Element, Peak Element, Search on Answer (Koko, Aggressive Cows, Book Allocation), Partition Median.',
      notes: `<h3>Core Patterns</h3><ul>
        <li><strong>Safe Mid:</strong> <code>mid = lo + Math.floor((hi - lo) / 2)</code> prevents overflow.</li>
        <li><strong>BS on Answer:</strong> When feasibility <code>canDo(x)</code> is monotonic (FFF...TTT or TTT...FFF), binary search the answer range!</li>
        <li><strong>Partition Search:</strong> Median / Kth element of 2 sorted arrays in <code>O(log(min(m, n)))</code>.</li>
      </ul>`,
      faqs: [
        { q: 'When can you apply Binary Search on Answer?', a: 'Whenever the answer lies in a bounded range [lo, hi] and you can write a fast feasibility function check(mid) that is monotonic (all false then all true, or vice versa).', companies: ['Google', 'Amazon', 'Apple'], diff: 'Medium' },
        { q: 'How do you handle duplicates in Search in Rotated Sorted Array II?', a: 'When nums[lo] == nums[mid] == nums[hi], you cannot tell which half is sorted, so shrink both ends: lo++, hi--.', companies: ['Apple', 'Meta'], diff: 'Medium' }
      ],
      tests: [
        { title: 'Core Binary Search', questions: [
          ['Why write lo + (hi - lo) / 2 instead of (lo + hi) / 2?', ['Faster', 'Avoids signed integer overflow', 'Rounds up', 'Works on strings'], 1, 'lo + hi can exceed INT_MAX.', 'Apple'],
          ['Time complexity of Find Minimum in Rotated Sorted Array (distinct)?', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 1, 'Always discard the sorted half after recording its min.', 'Google'],
          ['In Single Element in Sorted Array, before the single element pairs start at:', ['Odd indices', 'Even indices (0, 2, 4...)', 'Prime indices', 'End only'], 1, 'The single element flips pair alignment to odd indices.', 'Amazon']
        ]},
        { title: 'BS on Answer', questions: [
          ['In Koko Eating Bananas, search space [lo, hi] is:', ['[0, n]', '[1, max(piles)]', '[min(piles), sum(piles)]', '[1, h]'], 1, 'Min speed is 1; eating faster than max(piles) gives no extra gain.', 'Google'],
          ['In Aggressive Cows, we search for the:', ['Minimum possible max distance', 'Maximum possible min distance', 'Average gap', 'Total stalls'], 1, 'Monotonic: if distance d works, all < d also work.', 'Amazon'],
          ['In Book Allocation Problem, lo is initialized to:', ['0', 'max(pages)', 'sum(pages)', '1'], 1, 'A student must hold at least the single largest book.', 'Apple']
        ]},
        { title: '2D Binary Search', questions: [
          ['Staircase search in a row- and col-sorted M×N matrix runs in:', ['O(M*N)', 'O(M + N)', 'O(log M * log N)', 'O(1)'], 1, 'Start top-right: move down if smaller, left if larger.', 'Meta'],
          ['Peak Element in 2D grid optimal time complexity:', ['O(M*N)', 'O(M log N)', 'O(M²)', 'O(1)'], 1, 'Binary search columns, find max in mid column.', 'Google'],
          ['Matrix Median (row-wise sorted) counts elements <= mid using:', ['Linear scan', 'upper_bound binary search per row', 'HashMap', 'Sorting all'], 1, 'Count <= mid across rows to check against (R*C)/2.', 'Apple']
        ]},
        { title: 'Partition Search', questions: [
          ['Optimal time complexity for Median of Two Sorted Arrays?', ['O(m+n)', 'O(log(min(m, n)))', 'O(log(m*n))', 'O(m log n)'], 1, 'Binary search partition on the smaller array.', 'Apple'],
          ['To guarantee smallest search space in Median of 2 Sorted Arrays:', ['Always search larger', 'Swap so nums1 is the smaller array', 'Sort both again', 'Merge first'], 1, 'Prevents out-of-bounds partition j.', 'Google'],
          ['If maxLeft1 <= minRight2 && maxLeft2 <= minRight1, for even total length median is:', ['max(maxL1, maxL2)', '(max(maxL1, maxL2) + min(minR1, minR2)) / 2.0', 'min(minR1, minR2)', '0'], 1, 'Average of the two middle elements.', 'Meta']
        ]},
        { title: 'Duplicates & Edge Cases', questions: [
          ['Worst-case time of Search in Rotated Sorted Array II (with duplicates)?', ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'], 1, 'When all elements equal except target, lo++/hi-- degrades to O(n).', 'Amazon'],
          ['Nth root of M uses binary search over [1, M] because f(x) = x^n is:', ['Periodic', 'Strictly monotonically increasing', 'Constant', 'Random'], 1, 'Guard against overflow when multiplying x^n.', 'Apple'],
          ['In Find Peak Element, if nums[mid] < nums[mid+1], move:', ['hi = mid - 1', 'lo = mid + 1', 'Return mid', 'Swap'], 1, 'An uphill slope guarantees a peak exists on the right.', 'Google']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-sw', name: 'Sliding Window & 2P', short: 'SW', color: '#b388ff', dsaModule: 'Sliding Window and Two Pointers',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Longest Unique Substring, Card Points, Max Ones III, Char Replacement, At Most K Distinct, Min Window Substring.',
      notes: `<h3>Core Template</h3><ul>
        <li>Expand <code>right</code>; while window invalid, shrink <code>left</code>; update best answer.</li>
        <li><strong>Counting Trick:</strong> <code>exactly(K) = atMost(K) - atMost(K - 1)</code> (used in Binary Subarrays &amp; Nice Subarrays!).</li>
      </ul>`,
      faqs: [
        { q: 'How do you count subarrays with EXACTLY K odd numbers in O(n)?', a: 'Write helper atMost(K) using a standard sliding window, then return atMost(K) - atMost(K - 1).', companies: ['Google', 'Meta', 'Apple'], diff: 'Medium' }
      ],
      tests: [
        { title: 'Variable Window Basics', questions: [
          ['Optimal time complexity of Longest Substring Without Repeating Characters?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'], 2, 'Each pointer advances at most n times.', 'Apple'],
          ['When a duplicate char is seen inside the window, jump left to:', ['left + 1', 'max(left, lastSeen[ch] + 1)', '0', 'right'], 1, 'Never move left backward!', 'Google'],
          ['For exactly(K) using sliding window, compute:', ['atMost(K) + atMost(K-1)', 'atMost(K) - atMost(K-1)', 'atLeast(K) / 2', 'K * n'], 1, 'Exact difference of cumulative counts.', 'Meta']
        ]},
        { title: 'Shrink & Replace', questions: [
          ['In Longest Repeating Character Replacement, window is valid when:', ['(winLen - maxFreq) <= k', 'maxFreq <= k', 'winLen <= k', 'distinct <= k'], 0, 'Replace all non-majority chars inside the window.', 'Amazon'],
          ['Minimum Window Substring tracks validity cleanly using:', ['Sorting window', 'formed == required character counts', 'Recursion', 'Trie'], 1, 'O(n + m) total time.', 'Apple'],
          ['Max Consecutive Ones III is equivalent to:', ['Longest subarray with at most K zeros', 'Shortest subarray of 1s', 'Count of 1s', 'Binary search'], 0, 'Flip up to K zeros inside the window.', 'Google']
        ]},
        { title: 'Fixed & Counting Windows', questions: [
          ['Maximum Points from Cards (K picks from either end) transforms into:', ['Min-sum subarray of size n - K', 'Max-sum of size K', 'Sorting', 'DP'], 0, 'Minimize the unpicked contiguous middle segment.', 'Meta'],
          ['Number of Substrings Containing All Three Characters adds at each right:', ['1', '1 + min(lastA, lastB, lastC)', 'right - left', 'n'], 1, 'Every start index <= minLast forms a valid substring.', 'Amazon'],
          ['Space complexity for ASCII char frequency array:', ['O(n)', 'O(1) (fixed 128/256)', 'O(n²)', 'O(log n)'], 1, 'Constant alphabet size.', 'Apple']
        ]},
        { title: 'At Most K Distinct', questions: [
          ['Data structure tracking distinct chars inside window:', ['Stack', 'HashMap char → freq (delete when 0)', 'Heap', 'Union Find'], 1, 'map.size() gives distinct count in O(1).', 'Google'],
          ['When map.size() > K, shrink window by:', ['Advancing right', 'Decrementing freq[s[left]] and advancing left', 'Resetting map', 'Returning'], 1, 'Restore invariant map.size() <= K.', 'Apple'],
          ['Binary Subarrays With Sum fails with plain 1-window when:', ['goal == 0', 'Multiple zeros create ambiguous shrink choices', 'All ones', 'n is even'], 1, 'Use atMost(goal) - atMost(goal-1) or prefix HashMap.', 'Meta']
        ]},
        { title: 'FAANG Speed Round', questions: [
          ['Total times left and right move across an array of length n:', ['At most 2n', 'n²', 'n log n', 'n³'], 0, 'Amortized O(n) linear time.', 'Amazon'],
          ['Does plain sliding window work with negative integers for sum == K?', ['Yes always', 'No, monotonicity breaks', 'Only if sorted', 'Only for K=0'], 1, 'Use prefix sum + HashMap instead.', 'Apple'],
          ['In Minimum Window Substring, when shrinking left, update answer:', ['Only while window remains valid', 'After it becomes invalid', 'Once at end', 'Never'], 0, 'Capture shortest valid window before removing a required char.', 'Google']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-rec', name: 'Recursion & Backtracking', short: 'REC', color: '#ff7b72', dsaModule: 'Recursion and Backtracking',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Subsets, Generate Parentheses, Combination Sum I/II, Palindrome Partitioning, Word Search, N-Queens, Sudoku.',
      notes: `<h3>Core Template</h3><ul>
        <li><strong>Choose → Explore → Unchoose:</strong> Always undo state mutation on return.</li>
        <li><strong>Duplicate Skipping:</strong> Sort input, then skip <code>if (i &gt; start &amp;&amp; nums[i] === nums[i-1]) continue</code>.</li>
      </ul>`,
      faqs: [
        { q: 'How do you check N-Queens diagonal conflicts in O(1)?', a: 'Track three boolean arrays/sets: col[c], diag1[r - c + n - 1] (main diagonal), and diag2[r + c] (anti-diagonal).', companies: ['Apple', 'Google', 'Amazon'], diff: 'Hard' }
      ],
      tests: [
        { title: 'Subsets & Pick/Skip', questions: [
          ['Total subsets of an array of n distinct elements?', ['n²', '2^n', 'n!', '2n'], 1, 'Each element has 2 choices: include or exclude.', 'Apple'],
          ['How do you avoid duplicate subsets in Subsets II?', ['Skip all duplicates', 'Sort + skip if i > idx && nums[i] == nums[i-1]', 'Use stack', 'Reverse array'], 1, 'Allows first occurrence per recursion level only.', 'Google'],
          ['Generate Parentheses adds a closing ")" only when:', ['close < n', 'close < open', 'open == 0', 'open == close'], 1, 'Maintains well-formed prefix invariant.', 'Meta']
        ]},
        { title: 'Combination Sum', questions: [
          ['In Combination Sum I (reuse allowed), recursive call passes index:', ['i + 1', 'i (same index)', '0', 'i - 1'], 1, 'Lets the same candidate be picked again.', 'Amazon'],
          ['In Combination Sum II (each element once), pass index:', ['i', 'i + 1', '0', 'start'], 1, 'Advances past the used element.', 'Apple'],
          ['Early pruning when array is sorted:', ['if (nums[i] > target) break', 'continue always', 'skip even', 'double target'], 0, 'All subsequent elements are even larger.', 'Google']
        ]},
        { title: 'Partition & Grid Search', questions: [
          ['In Word Search, how do you avoid revisiting a cell in the current path?', ['Global visited never cleared', 'Mark cell temporarily (e.g. "#") and restore after DFS', 'Sort grid', 'BFS queue'], 1, 'Classic backtracking choose/unchoose.', 'Apple'],
          ['In Palindrome Partitioning, worst-case number of partitions for length n:', ['n²', '2^(n-1)', 'n!', 'n log n'], 1, 'Every gap between chars can either cut or not cut.', 'Meta'],
          ['Base case in Sudoku Solver returns true when:', ['No empty "." cell remains', 'First row filled', 'Half board filled', '3 boxes filled'], 0, 'All 81 cells satisfy row/col/box constraints.', 'Google']
        ]},
        { title: 'N-Queens Optimization', questions: [
          ['Cells on the same main diagonal (↘) share identical:', ['r + c', 'r - c', 'r * c', 'r ^ c'], 1, 'Row and column both increment by +1.', 'Google'],
          ['Cells on the same anti-diagonal (↙) share identical:', ['r - c', 'r + c', 'r / c', 'c'], 1, 'Row +1 and col -1 cancel out.', 'Apple'],
          ['Time complexity of Letter Combinations of Phone Number (length n):', ['O(n²)', 'O(4^n · n)', 'O(2^n)', 'O(n log n)'], 1, 'Digits 7 and 9 map to 4 letters each.', 'Amazon']
        ]},
        { title: 'Backtracking vs DP', questions: [
          ['Stack space of recursion tree of depth D:', ['O(1)', 'O(D)', 'O(2^D)', 'O(D²)'], 1, 'Only the current root-to-leaf path lives on the call stack.', 'Meta'],
          ['When backtracking asks only COUNT or MIN/MAX with overlapping states, optimize with:', ['Bubble sort', 'Memoization / DP', 'Linked list', 'Stack'], 1, 'Avoid recomputing identical subproblems.', 'Apple'],
          ['Forgetting to pop/restore state after recursive call causes:', ['Faster code', 'Corrupted sibling branches / wrong answers', 'Lower memory', 'Nothing'], 1, 'State leaks across exploration branches.', 'Google']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-ll', name: 'Linked List (Striver-180)', short: 'LL', color: '#4da6ff', dsaModule: 'Linked List',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Middle, Cycle Detection & Start, Intersection, Reverse K-Groups, Clone Random Pointer, Sort LL, Flatten LL.',
      notes: `<h3>Core Patterns</h3><ul>
        <li><strong>Fast &amp; Slow Pointers:</strong> Middle, cycle detection (Floyd's tortoise &amp; hare), cycle start, palindrome check.</li>
        <li><strong>Dummy Head Node:</strong> Eliminates edge cases when modifying head (merge, delete nth from end, add two numbers, reverse K-groups).</li>
      </ul>`,
      faqs: [
        { q: 'Why does resetting slow to head after meeting fast find the cycle start?', a: 'Let L be distance head→start, C be cycle length, and k be offset inside cycle. Fast covers 2(L+k) = L+k+mC ⇒ L = mC - k. Walking L steps from both head and meeting point converges exactly at the cycle entry.', companies: ['Apple', 'Google', 'Amazon'], diff: 'Medium' }
      ],
      tests: [
        { title: 'Fast & Slow Pointers', questions: [
          ['Floyd’s Cycle Detection runs in:', ['O(n) time, O(n) space', 'O(n) time, O(1) space', 'O(log n), O(1)', 'O(n²), O(1)'], 1, 'Two pointers moving 1x and 2x speed.', 'Apple'],
          ['Find Nth Node From End in one pass uses:', ['Two pointers separated by gap N', 'HashMap', 'Sorting', 'Stack'], 0, 'When fast reaches tail, slow is at target.', 'Amazon'],
          ['Check if LL is palindrome in O(1) space by:', ['Copy to array', 'Find middle → reverse second half → compare', 'Hash values', 'Two stacks'], 1, 'Optional: reverse second half back to restore list.', 'Meta']
        ]},
        { title: 'Reversal & Merge', questions: [
          ['Iterative reverse LL uses how many extra pointers?', ['1', '3 (prev, curr, next)', 'n', 'log n'], 1, 'Save next before rewiring curr->next = prev.', 'Apple'],
          ['Optimal time & space to sort a Linked List?', ['O(n log n), O(log n) stack (Merge Sort)', 'O(n²), O(1)', 'O(n), O(n)', 'O(n log n), O(n²)'], 0, 'Merge sort avoids random-access overhead.', 'Google'],
          ['Merge Two Sorted Lists time complexity:', ['O(n + m)', 'O(n * m)', 'O(log(n+m))', 'O(n²)'], 0, 'Single linear merge using dummy node.', 'Amazon']
        ]},
        { title: 'Y-Intersection & Cycle Length', questions: [
          ['Elegant O(1)-space trick for Intersection of Two Y Linked Lists:', ['Count differences or redirect ptrA→headB & ptrB→headA', 'HashSet', 'Reverse both', 'Sort nodes'], 1, 'Both travel exact length (a + b + c).', 'Meta'],
          ['After slow == fast inside a cycle, find cycle length by:', ['Keeping one fixed and walking the other until they meet again', 'Counting from head', 'Using recursion', 'Sorting'], 0, 'Direct O(C) traversal.', 'Apple'],
          ['Rotate LL right by K uses K = K % len to handle:', ['Null list', 'K >= length efficiently', 'Cycles', 'Duplicates'], 1, 'Full rotations return original list.', 'Google']
        ]},
        { title: 'Hard LL Rewiring', questions: [
          ['Clone LL with Random Pointer in O(1) extra space interleaves:', ['Original→Copy→Original→Copy adjacent nodes', 'Arrays', 'Two stacks', 'Heaps'], 0, 'Copy random pointer via curr->next->random = curr->random->next.', 'Apple'],
          ['Reverse Nodes in K-Group leaves remaining < K nodes:', ['Reversed', 'Deleted', 'Unchanged in original order', 'Sorted'], 2, 'Check K nodes exist before reversing group.', 'Amazon'],
          ['Flattening a multi-level sorted LL repeatedly applies:', ['Merge two sorted lists (or Min-Heap)', 'DFS only', 'QuickSort', 'BFS'], 0, 'Merges sorted bottom lists cleanly.', 'Google']
        ]},
        { title: 'Edge Cases', questions: [
          ['Sort LL of 0s, 1s, 2s without overwriting data uses:', ['3 dummy-headed sublists (zero, one, two) linked together', 'Bubble sort', 'HashMap', 'Stack'], 0, 'O(n) time, O(1) space.', 'Meta'],
          ['Add Two Numbers forgets carry after both lists end for input:', ['[1]+[2]', '[9]+[1]', '[0]+[0]', '[4]+[2]'], 1, 'Must append final node when carry > 0.', 'Apple'],
          ['Best safeguard against null-pointer bugs when changing head:', ['Dummy sentinel node', 'Global pointer', 'Recursion limit', 'Cast to void*'], 0, 'Return dummy.next at the end.', 'Amazon']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-stack', name: 'Stack & Queues (Striver-180)', short: 'STK', color: '#2cbb5d', dsaModule: 'Stack and Queues',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Next Greater Element, Stock Span, Sum of Subarray Mins/Ranges, Sliding Window Max, Histogram, Min Stack, LRU & LFU Cache.',
      notes: `<h3>Core Patterns</h3><ul>
        <li><strong>Monotonic Stack:</strong> Solve Next/Previous Greater/Smaller in amortized <code>O(n)</code>.</li>
        <li><strong>Monotonic Deque:</strong> Sliding Window Maximum in <code>O(n)</code> (store indices, front = max).</li>
        <li><strong>LRU Cache:</strong> <code>HashMap + Doubly Linked List</code> → O(1) get &amp; put.</li>
      </ul>`,
      faqs: [
        { q: 'Explain LRU Cache vs LFU Cache internal structures.', a: 'LRU uses a HashMap + single Doubly Linked List (move accessed node to front, evict tail) in O(1). LFU uses a key→node HashMap, a freq→DLL HashMap, and tracks minFreq for O(1) get/put and LRU tie-breaking.', companies: ['Apple', 'Amazon', 'Google', 'Meta'], diff: 'Hard' }
      ],
      tests: [
        { title: 'Monotonic Stack', questions: [
          ['Amortized time of Next Greater Element using a monotonic stack?', ['O(n²)', 'O(n)', 'O(n log n)', 'O(1)'], 1, 'Each element is pushed and popped at most once.', 'Apple'],
          ['Circular Next Greater Element-II simulates wrapping by iterating:', ['0 to n-1', '0 to 2n-1 using i % n', 'n to 0 only', 'Random order'], 1, 'Handles circular lookahead cleanly.', 'Amazon'],
          ['Online Stock Span stores pairs of:', ['(price, index) or (price, span)', '(min, max)', '(key, val)', '(sum, avg)'], 0, 'Pop smaller/equal prices and accumulate spans.', 'Google']
        ]},
        { title: 'Histogram & Matrix', questions: [
          ['Largest Rectangle in Histogram optimal time complexity:', ['O(n²)', 'O(n log n)', 'O(n)', 'O(n³)'], 2, 'Width = nextSmaller - prevSmaller - 1.', 'Apple'],
          ['Maximal Rectangle in a 2D binary matrix reduces each row to:', ['Largest Rectangle in Histogram', 'BFS', 'Binary Search', 'Trie'], 0, 'Accumulate consecutive 1 heights vertically.', 'Google'],
          ['Sliding Window Maximum uses which data structure for O(n)?', ['Min-Heap', 'Monotonic Decreasing Deque', 'Stack', 'HashSet'], 1, 'Front holds index of current window maximum.', 'Meta']
        ]},
        { title: 'Subarray Contributions', questions: [
          ['Sum of Subarray Minimums avoids double-counting duplicates by using:', ['Strict `<` on one side and `<=` on the other', 'Always `<`', 'Always `<=`', 'Sorting'], 0, 'Assigns each equal-value tie uniquely to one index.', 'Amazon'],
          ['Sum of Subarray Ranges equals:', ['Sum(max) + Sum(min)', 'Sum(max) - Sum(min)', 'Max - Min only', 'Avg'], 1, 'Two monotonic stack passes.', 'Meta'],
          ['Remove K Digits builds the smallest number using a:', ['Monotonic Increasing Stack', 'Max-Heap', 'Queue', 'Trie'], 0, 'Pop larger previous digits while k > 0.', 'Google']
        ]},
        { title: 'Design: Min Stack, LRU, LFU', questions: [
          ['LRU Cache achieves O(1) get and put using:', ['Array + Sort', 'HashMap + Doubly Linked List', 'BST', 'Min-Heap'], 1, 'Map gives O(1) node access; DLL gives O(1) move-to-front/evict.', 'Apple'],
          ['Min Stack in O(1) time stores:', ['(val, currentMin) or encoded delta', 'Sorted list', 'Heap', 'Queue'], 0, 'Every level remembers minimum up to that element.', 'Amazon'],
          ['LFU Cache tie-breaks equal frequencies by evicting the:', ['Largest key', 'Least Recently Used (LRU) inside that freq bucket', 'Random key', 'First inserted ever'], 1, 'Each frequency maps to its own DLL.', 'Meta']
        ]},
        { title: 'Asteroids & Celebrity', questions: [
          ['In Asteroid Collision, a collision happens only when:', ['stackTop > 0 and curr < 0', 'stackTop < 0 and curr > 0', 'Both positive', 'Both negative'], 0, 'Moving right meets moving left.', 'Apple'],
          ['Celebrity Problem optimal time complexity:', ['O(n²)', 'O(n)', 'O(n log n)', 'O(log n)'], 1, 'Stack/two-pointer elimination leaves 1 candidate, then verify row/col.', 'Google'],
          ['A queue needs how many stacks for amortized O(1) enqueue/dequeue?', ['1', '2 (in-stack and out-stack)', '3', 'n'], 1, 'Transfer in→out only when out is empty.', 'Amazon']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-greedy', name: 'Greedy Algorithms', short: 'GRD', color: '#ffc01e', dsaModule: 'Greedy Algorithms',
      companies: ['Amazon', 'Google', 'Apple', 'Meta'],
      summary: 'Jump Game, Valid Parenthesis String, Candy, N Meetings, Insert/Non-overlapping Intervals, Min Platforms, Job Sequencing.',
      notes: `<h3>Core Patterns</h3><ul>
        <li><strong>Intervals:</strong> Sort by <em>end time</em> for max non-overlapping meetings / min removals.</li>
        <li><strong>Sweep Line:</strong> Sort arrivals &amp; departures separately for Min Platforms.</li>
      </ul>`,
      faqs: [
        { q: 'Why sort by END time (not start time or duration) for N Meetings in One Room?', a: 'Finishing earlier leaves the maximum remaining timeline free for future meetings (provable by exchange argument).', companies: ['Amazon', 'Google', 'Apple'], diff: 'Easy' }
      ],
      tests: [
        { title: 'Intervals & Scheduling', questions: [
          ['For max non-overlapping meetings, sort intervals by:', ['Start time', 'End time ascending', 'Duration', 'Random'], 1, 'Leaves maximum room for subsequent intervals.', 'Amazon'],
          ['Minimum removals for Non-overlapping Intervals = n - ?', ['Max non-overlapping intervals', 'Overlaps²', 'Start time', 'n/2'], 0, 'Dual of activity selection.', 'Google'],
          ['Minimum Railway Platforms sorts:', ['Start & end together', 'Arrival and departure arrays independently (two-pointer sweep)', 'By train ID', 'By duration'], 1, 'Tracks max concurrent active trains.', 'Apple']
        ]},
        { title: 'Jump Game & Candy', questions: [
          ['Jump Game I greedy invariant tracks:', ['Farthest reachable index so far', 'Smallest jump', 'Total jumps', 'Stack'], 0, 'If i > maxReach, return false.', 'Meta'],
          ['Candy distribution needs how many passes?', ['1 pass', '2 passes (left→right then right→left)', 'n passes', 'log n passes'], 1, 'Satisfies both left and right neighbor constraints.', 'Google'],
          ['Valid Parenthesis Checker with "*" tracks:', ['[low, high] range of possible open "(" counts', 'Single count', 'HashMap', 'DP table'], 0, 'If high < 0, return false; valid if low == 0 at end.', 'Apple']
        ]},
        { title: 'Job Sequencing & Insert Interval', questions: [
          ['Job Sequencing maximizes profit by sorting jobs by:', ['Deadline ascending', 'Profit descending', 'ID', 'Random'], 1, 'Assign each job to latest free slot <= deadline.', 'Amazon'],
          ['Insert Interval on already-sorted intervals runs in:', ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'], 1, 'Three linear phases: before, merge overlapping, after.', 'Meta'],
          ['Greedy fails on Coin Change when denominations are:', ['Canonical (US coins)', 'Arbitrary like [1, 3, 4] for target 6', 'Powers of 2', 'All 1s'], 1, 'Greedy picks 4+1+1 (3 coins) instead of 3+3 (2 coins) — use DP.', 'Google']
        ]},
        { title: 'Correctness & Tradeoffs', questions: [
          ['Classic proof technique for greedy optimality?', ['Master theorem', 'Exchange argument', 'Pigeonhole only', 'Random sampling'], 1, 'Show swapping optimal choice with greedy never worsens solution.', 'Apple'],
          ['When greedy fails, usually switch to:', ['Dynamic Programming', 'Linear search', 'Bubble sort', 'Hashing'], 0, 'DP explores all subproblem choices.', 'Amazon'],
          ['Meeting Rooms II (min rooms needed) matches:', ['N Meetings', 'Minimum Railway Platforms', 'Jump Game', 'Candy'], 1, 'Max overlap count at any timestamp.', 'Google']
        ]},
        { title: 'FAANG Review', questions: [
          ['Time complexity of Job Sequencing optimized with DSU:', ['O(n²)', 'O(n log n + n·α(d))', 'O(n³)', 'O(1)'], 1, 'DSU finds latest available slot in near O(1).', 'Amazon'],
          ['Two intervals [s1, e1] and [s2, e2] overlap when (sorted s1<=s2):', ['s2 < e1 (or <= for touching)', 's2 > e1', 'e2 < s1', 'Never'], 0, 'Second starts before first ends.', 'Apple'],
          ['Space complexity of greedy Jump Game I:', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 1, 'Single maxReach integer.', 'Meta']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-heaps', name: 'Heaps (Striver-180)', short: 'HP', color: '#ffa116', dsaModule: 'Heaps',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Heapify, Build Heap O(n), Min Heap implementation, Kth Largest Element, Find Median from Data Stream.',
      notes: `<h3>Core Facts</h3><ul>
        <li>Array representation: parent = <code>(i-1)/2</code>, left = <code>2i+1</code>, right = <code>2i+2</code>.</li>
        <li><strong>Build Heap is O(n)</strong> (tight sum of heights), NOT O(n log n)!</li>
        <li><strong>Running Median:</strong> Max-heap (lower half) + Min-heap (upper half), size diff ≤ 1.</li>
      </ul>`,
      faqs: [
        { q: 'Why is Build-Heap O(n) instead of O(n log n)?', a: 'Half the nodes are leaves (height 0, cost 0). Only the single root sifts down log n levels. Summing (n / 2^(h+1)) * h converges to O(n).', companies: ['Google', 'Apple', 'Amazon'], diff: 'Medium' }
      ],
      tests: [
        { title: 'Heap Properties', questions: [
          ['Time complexity of Build Heap (Floyd bottom-up)?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], 2, 'Starts from last non-leaf (n/2 - 1) down to 0.', 'Google'],
          ['In 0-indexed array heap, left child of i is at:', ['2i', '2i + 1', 'i + 1', '2i + 2'], 1, 'Right child is at 2i + 2.', 'Apple'],
          ['Min-Heap extractMin() time complexity:', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Swap root with last, pop, siftDown(0).', 'Amazon']
        ]},
        { title: 'Top-K Patterns', questions: [
          ['To find Kth LARGEST element in O(n log k), maintain a:', ['Max-Heap of size k', 'Min-Heap of size k', 'Stack', 'Queue'], 1, 'Top of size-k min-heap is the Kth largest.', 'Meta'],
          ['Quickselect average time for Kth Largest:', ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], 0, 'Recurse into only one partition side.', 'Google'],
          ['Merge K Sorted Lists optimal time:', ['O(N*K)', 'O(N log K)', 'O(N²)', 'O(K)'], 1, 'Min-heap of size K holds current list heads.', 'Apple']
        ]},
        { title: 'Running Median', questions: [
          ['Find Median from Data Stream uses:', ['Two stacks', 'Max-Heap (left half) + Min-Heap (right half)', 'Queue', 'Trie'], 1, 'Keep sizes balanced within 1.', 'Apple'],
          ['addNum() complexity in two-heap MedianFinder:', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Heap push/rebalance.', 'Amazon'],
          ['findMedian() complexity in two-heap MedianFinder:', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 0, 'Peek heap top(s) directly.', 'Meta']
        ]},
        { title: 'Internals & Ops', questions: [
          ['Space complexity of in-place HeapSort:', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 1, 'No auxiliary array required.', 'Google'],
          ['Is HeapSort a stable sort?', ['Yes', 'No', 'Only for ints', 'Only for strings'], 1, 'Long swaps reorder equal keys.', 'Amazon'],
          ['Peek minimum element in a Min-Heap:', ['O(1)', 'O(log n)', 'O(n)', 'O(k)'], 0, 'Stored at index 0.', 'Apple']
        ]},
        { title: 'FAANG Hard Mix', questions: [
          ['Last non-leaf node index in 0-indexed array of size n:', ['n - 1', 'Math.floor(n/2) - 1', '0', 'n/4'], 1, 'All indices >= n/2 are leaves.', 'Google'],
          ['To search an arbitrary value X in a Binary Heap takes:', ['O(1)', 'O(log n)', 'O(n)', 'O(k)'], 2, 'No global left/right ordering like BST.', 'Apple'],
          ['Best heap choice for Dijkstra’s shortest path:', ['Binary Min-Heap (or Fibonacci)', 'Max-Heap', 'Queue', 'Stack'], 0, 'Always extracts minimum-distance vertex.', 'Meta']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-bt', name: 'Binary Trees (Striver-180)', short: 'BT', color: '#2cbb5d', dsaModule: 'Binary Trees',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Level Order, Max Width, Views, Distance K, Burn Tree, Vertical Order, Diameter, LCA, Boundary, Morris, Max Path Sum, Serialize.',
      notes: `<h3>Core Patterns</h3><ul>
        <li><strong>BFS:</strong> Level Order, Max Width (normalize indices to prevent overflow), Views, Distance K / Burn Tree (store parent map first!).</li>
        <li><strong>DFS / Tree DP:</strong> Diameter, Max Path Sum (return single-branch max upward; update global with left+right+node).</li>
        <li><strong>Morris Traversal:</strong> O(1) extra space inorder via temporary threaded links.</li>
      </ul>`,
      faqs: [
        { q: 'How do you prevent integer overflow in Maximum Width of Binary Tree?', a: 'At each level, subtract the level’s leftmost node index (minIdx) from every node index before computing 2*i+1 and 2*i+2.', companies: ['Apple', 'Amazon', 'Google'], diff: 'Medium' }
      ],
      tests: [
        { title: 'BFS & Views', questions: [
          ['Level Order Traversal uses:', ['Stack', 'Queue', 'Heap', 'Set'], 1, 'Processes nodes FIFO level by level.', 'Apple'],
          ['Top View keeps for each horizontal distance (HD):', ['Last seen node', 'FIRST seen node in BFS', 'Smallest value', 'Largest value'], 1, 'Highest level wins.', 'Amazon'],
          ['Vertical Order Traversal sorts ties at same (row, col) by:', ['Input order', 'Node value ascending', 'Pointer address', 'Depth'], 1, 'Required by LeetCode 987.', 'Meta']
        ]},
        { title: 'Tree DP & LCA', questions: [
          ['In Max Path Sum, negative child branch contributions are clamped to:', ['Keep negative', '0 via max(0, dfs(child))', '-Infinity', '1'], 1, 'Never add a negative branch that lowers the sum.', 'Google'],
          ['Optimal time complexity of Diameter of Binary Tree:', ['O(n²)', 'O(n)', 'O(n log n)', 'O(h²)'], 1, 'Compute height and update max(L+R) in one DFS.', 'Apple'],
          ['In LCA of Binary Tree, if both left and right recursive calls return non-null:', ['Return null', 'Current node IS the LCA', 'Return left only', 'Return right only'], 1, 'p and q reside in opposite subtrees.', 'Meta']
        ]},
        { title: 'Parent-Pointer BFS', questions: [
          ['Nodes at Distance K / Burn Tree first converts tree to undirected graph via:', ['Sorting', 'BFS/DFS populating node → parent HashMap', 'Heap', 'Trie'], 1, 'Allows traversing up to parent as well as down.', 'Amazon'],
          ['Remember to avoid revisiting nodes in Burn Tree using:', ['visited Set', 'Stack', 'Max-Heap', 'Modulo'], 0, 'Prevents bouncing parent ↔ child infinitely.', 'Apple'],
          ['Serialize/Deserialize BT commonly uses:', ['Level-order BFS with "null" markers', 'Values only', 'Sorted list', 'Inorder alone'], 0, 'Inorder alone cannot uniquely rebuild shape.', 'Google']
        ]},
        { title: 'Construct & Morris', questions: [
          ['Unique Binary Tree reconstruction requires:', ['Preorder + Postorder always', 'Inorder + (Preorder OR Postorder)', 'Level order only', 'Inorder only'], 1, 'Inorder splits left and right subtrees.', 'Amazon'],
          ['Morris Inorder Traversal extra space complexity:', ['O(n)', 'O(h)', 'O(1)', 'O(log n)'], 2, 'Temporarily threads inorder predecessor → curr.', 'Google'],
          ['In Morris traversal, before moving left, link predecessor.right to:', ['null', 'curr', 'curr.right', 'root'], 1, 'Restore to null on the second visit.', 'Apple']
        ]},
        { title: 'Boundary & Width', questions: [
          ['Anti-clockwise Boundary Traversal visits right boundary:', ['Top-down', 'Bottom-up (reversed), excluding leaves', 'With leaves twice', 'Random'], 1, 'Prevents duplicating corner leaf nodes.', 'Meta'],
          ['Max Width index normalization per level prevents:', ['Null pointer', '64-bit integer overflow on deep skewed trees', 'Duplicate keys', 'Stack overflow'], 1, 'Subtract minIdx of the current level.', 'Apple'],
          ['Total edges in a tree with N nodes:', ['N', 'N - 1', 'N + 1', '2N'], 1, 'Fundamental tree property.', 'Google']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-bst', name: 'Binary Search Trees', short: 'BST', color: '#4da6ff', dsaModule: 'Binary Search Trees',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Insert, Delete, LCA, Validate BST, Preorder→BST, Successor/Predecessor, Kth Smallest, Two Sum, Recover BST, Largest BST.',
      notes: `<h3>Golden Rule</h3><ul><li><strong>Inorder traversal of any valid BST is strictly sorted!</strong></li><li>Validate using <code>(minBound, maxBound)</code> passed recursively — NOT just immediate children!</li></ul>`,
      faqs: [
        { q: 'Why is checking only left.val < root.val < right.val wrong for Validate BST?', a: 'A node deep in the right subtree could still be smaller than an ancestor above it. Always pass strict (low, high) range bounds downward.', companies: ['Apple', 'Google', 'Amazon'], diff: 'Medium' }
      ],
      tests: [
        { title: 'Insert, Delete & LCA', questions: [
          ['Time complexity of Delete Node in a balanced BST:', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Proportional to tree height O(h).', 'Apple'],
          ['When deleting a BST node with 2 children, replace its value with:', ['Root', 'Inorder successor (min of right subtree) or predecessor', 'Left child only', 'Null'], 1, 'Preserves strict BST ordering.', 'Amazon'],
          ['In LCA of BST, if both p and q are smaller than root:', ['Go right', 'Go left', 'Return root', 'Return null'], 1, 'Both lie in the left subtree.', 'Google']
        ]},
        { title: 'Validation & Order', questions: [
          ['Inorder traversal of a valid BST produces:', ['Reverse order', 'Strictly sorted ascending order', 'Level order', 'Random'], 1, 'Core BST invariant.', 'Meta'],
          ['Kth Smallest in BST is found directly during:', ['Preorder', 'Inorder traversal (stop at k)', 'Postorder', 'Level order'], 1, 'Visits nodes smallest to largest.', 'Apple'],
          ['Validate BST passes down:', ['Nothing', '(minVal, maxVal) range bounds using long/null', 'Parent only', 'Depth'], 1, 'Catches ancestor-level violations.', 'Google']
        ]},
        { title: 'Construction & Two Sum', questions: [
          ['Construct BST from Preorder in O(n) uses:', ['Sorting O(n log n)', 'Upper-bound recursion', 'BFS', 'HashMap'], 1, 'Each node visited once.', 'Amazon'],
          ['Two Sum in BST in O(h) space uses:', ['Array dump', 'Two BST iterators (next & before)', 'Sorting', 'Trie'], 1, 'Simulates sorted two pointers on the fly.', 'Apple'],
          ['Inorder Successor in BST is the:', ['Largest smaller node', 'Smallest node strictly greater than key', 'Parent always', 'Root'], 1, 'Go left & record candidate when root.val > key.', 'Meta']
        ]},
        { title: 'Recover & Largest BST', questions: [
          ['Recover BST with two swapped nodes detects anomalies during:', ['Inorder traversal (prev.val > curr.val)', 'BFS', 'Postorder', 'Preorder'], 0, 'Track first, middle, and last violation nodes.', 'Google'],
          ['If swapped nodes are adjacent in inorder, how many inversions occur?', ['0', '1', '2', '3'], 1, 'Swap first and middle.', 'Apple'],
          ['Largest BST in Binary Tree returns bottom-up tuple:', ['(isBST/min, max, size)', 'Height only', 'Sum only', 'Color'], 0, 'Check left.max < node.val < right.min.', 'Amazon']
        ]},
        { title: 'Complexity Edge Cases', questions: [
          ['Worst-case search time in a skewed (unbalanced) BST:', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'Degrades into a linked list.', 'Apple'],
          ['Balanced BST implementations preventing skew include:', ['AVL & Red-Black Trees', 'Arrays', 'Stacks', 'Queues'], 0, 'Keep height O(log n) via rotations.', 'Google'],
          ['To validate BST with INT_MIN/INT_MAX node values, initialize bounds as:', ['INT_MIN, INT_MAX', '64-bit -Infinity / +Infinity (or null)', '0, 100', '-1, 1'], 1, 'Avoids false failure at boundary values.', 'Meta']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-graphs', name: 'Graphs (Striver-180)', short: 'GRF', color: '#ff7b72', dsaModule: 'Graphs',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'BFS/DFS, Bipartite, Cycles, Topo/Kahn, Kosaraju, Bridges, Dijkstra, Bellman-Ford, Floyd-Warshall, Word Ladder, DSU/MST.',
      notes: `<h3>Algorithm Selector</h3><ul>
        <li><strong>Unweighted Shortest Path:</strong> Plain BFS (<code>O(V+E)</code>).</li>
        <li><strong>Weighted (non-negative):</strong> Dijkstra (<code>O((V+E) log V)</code>).</li>
        <li><strong>Negative Weights / Cycles:</strong> Bellman-Ford (<code>O(VE)</code>).</li>
        <li><strong>All-Pairs:</strong> Floyd-Warshall (<code>O(V³)</code>).</li>
        <li><strong>Dynamic Connectivity / MST:</strong> DSU (path compression + union by rank, <code>O(α(V))</code>).</li>
      </ul>`,
      faqs: [
        { q: 'Why does Dijkstra fail with negative edge weights?', a: 'Dijkstra greedily locks the shortest popped node assuming future edges cannot decrease distance. Negative edges break that invariant.', companies: ['Google', 'Apple', 'Amazon'], diff: 'Medium' }
      ],
      tests: [
        { title: 'BFS, DFS & Bipartite', questions: [
          ['Time complexity of BFS on adjacency list:', ['O(V²)', 'O(V + E)', 'O(E log V)', 'O(V*E)'], 1, 'Visits every vertex and edge once.', 'Apple'],
          ['Rotten Oranges uses:', ['Single-source DFS', 'Multi-source BFS seeded with all initial rotten oranges', 'Dijkstra', 'DSU'], 1, 'Simultaneous minute-by-minute spread.', 'Amazon'],
          ['A graph is Bipartite iff it contains no:', ['Self-loop only', 'Odd-length cycle', 'Even-length cycle', 'Leaf'], 1, '2-colorable via BFS/DFS.', 'Google']
        ]},
        { title: 'Topo Sort & Connectivity', questions: [
          ['Kahn’s Algorithm (BFS Topo Sort) detects a directed cycle when:', ['Queue starts empty', 'Processed count < V', 'Indegree is 0', 'Edges > V'], 1, 'Nodes inside a cycle never hit indegree 0.', 'Meta'],
          ['Tarjan’s Bridge condition for edge (u, v):', ['low[v] > tin[u]', 'low[v] == tin[u]', 'tin[v] < tin[u]', 'deg(u)==1'], 0, 'No back-edge from v’s subtree reaches u or above.', 'Google'],
          ['Kosaraju’s SCC algorithm uses how many DFS passes?', ['1', '2 (second on transposed graph in finish-time order)', '3', 'V'], 1, 'Extracts each strongly connected component.', 'Amazon']
        ]},
        { title: 'Shortest Paths', questions: [
          ['Shortest path in unweighted undirected graph uses:', ['Dijkstra', 'BFS', 'Floyd-Warshall', 'Kruskal'], 1, 'O(V+E) optimal.', 'Apple'],
          ['Bellman-Ford relaxes all edges how many times?', ['V - 1 times (+1 check for negative cycle)', 'log V times', '1 time', 'V² times'], 0, 'Any further relaxation on Vth pass proves a negative cycle.', 'Google'],
          ['Floyd-Warshall time complexity:', ['O(V+E)', 'O(V²)', 'O(V³)', 'O(VE)'], 2, 'Triple loop k, i, j DP.', 'Meta']
        ]},
        { title: 'DSU & MST', questions: [
          ['DSU with path compression + union by rank runs in amortized:', ['O(log V)', 'O(α(V)) ≈ O(1)', 'O(V)', 'O(V²)'], 1, 'Inverse Ackermann function.', 'Apple'],
          ['Cheapest Flights Within K Stops modifies Dijkstra/BFS to track:', ['Only distance', 'BFS level / stops <= K', 'Parent only', 'Cycle'], 1, 'Prunes paths exceeding K stops.', 'Amazon'],
          ['Making a Large Island uses DSU to union 4-directional 1-cells and then:', ['Delete 1s', 'Try flipping each 0 and sum UNIQUE neighboring component roots + 1', 'Sort grid', 'Floyd-Warshall'], 1, 'Use a Set to avoid double-counting same adjacent component.', 'Meta']
        ]},
        { title: 'Word Ladder & Alien Dict', questions: [
          ['Word Ladder I models words as graph nodes and finds shortest path via:', ['DFS', 'BFS', 'Topo Sort', 'DSU'], 1, 'Each single-letter change is an unweighted edge.', 'Google'],
          ['Alien Dictionary derives character ordering using:', ['Kahn’s Topological Sort on first differing char pairs', 'QuickSort', 'Bellman-Ford', 'Trie only'], 0, 'Watch out for invalid prefix order (e.g. "abc" before "ab").', 'Apple'],
          ['Edges in a Minimum Spanning Tree of V connected vertices:', ['V', 'V - 1', '2V', 'E'], 1, 'Connects all vertices with zero cycles.', 'Amazon']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-dp', name: 'Dynamic Programming', short: 'DP', color: '#b388ff', dsaModule: 'Dynamic Programming',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Frog Jump, House Robber, Ninja Training, Knapsack, Target Sum, Coin Change II, LCS, LIS, Edit Distance, Wildcard, MCM, Palindrome Cut.',
      notes: `<h3>4-Step DP Framework</h3><ul><li>1) Define state <code>dp[i]</code> or <code>dp[i][j]</code>.</li><li>2) Write recurrence (take / skip / transition).</li><li>3) Base cases.</li><li>4) Memoize → Tabulate → Space-optimize!</li></ul>`,
      faqs: [
        { q: 'How do you find LIS in O(n log n)?', a: 'Maintain a tails array of smallest ending elements for each length. For each num, replace lower_bound(tails, num) (or push if largest). Length of tails equals LIS length.', companies: ['Google', 'Apple', 'Amazon'], diff: 'Hard' }
      ],
      tests: [
        { title: '1D & Grid DP', questions: [
          ['Space complexity of optimized House Robber:', ['O(n)', 'O(1) (two rolling variables)', 'O(n²)', 'O(log n)'], 1, 'Only depends on dp[i-1] and dp[i-2].', 'Apple'],
          ['In House Robber II (circular), split into:', ['max(rob(0..n-2), rob(1..n-1))', 'rob(0..n-1)', 'Even indices', 'Odd indices'], 0, 'First and last houses cannot both be robbed.', 'Amazon'],
          ['Unique Paths II with obstacles sets dp[r][c] = 0 when:', ['grid[r][c] == 1 (obstacle)', 'r == 0', 'c == 0', 'Always'], 0, 'No path passes through a blocked cell.', 'Google']
        ]},
        { title: 'Knapsack & Subset DP', questions: [
          ['In 1D space-optimized 0/1 Knapsack, iterate capacity w:', ['Left to right', 'Right to left (W down to wt[i])', 'Random', 'Twice'], 1, 'Prevents reusing the same item multiple times.', 'Meta'],
          ['In Unbounded Knapsack / Coin Change II, iterate w:', ['Right to left', 'Left to right (0 up to W)', 'Backwards', 'Even only'], 1, 'Allows unlimited reuse of each coin.', 'Amazon'],
          ['Target Sum (+/- signs) transforms into:', ['Subset sum equal to (total + target) / 2', 'Sorting', 'Greedy', 'LIS'], 0, 'Check parity and abs(target) <= total.', 'Apple']
        ]},
        { title: 'Sequence & String DP', questions: [
          ['LCS recurrence when s1[i] == s2[j]:', ['max(dp[i-1][j], dp[i][j-1])', '1 + dp[i-1][j-1]', '0', 'dp[i][j-1]'], 1, 'Match extends diagonal subproblem.', 'Google'],
          ['Longest Palindromic Subsequence of s equals:', ['LCS(s, reverse(s))', 'LIS(s)', 'Edit distance', 'Two pointers'], 0, 'Direct reduction to LCS.', 'Apple'],
          ['LIS optimal time complexity:', ['O(n²)', 'O(n log n) via Patience Sorting + Binary Search', 'O(n)', 'O(2^n)'], 1, 'Replace lower_bound in tails array.', 'Meta']
        ]},
        { title: 'Edit Distance & Wildcard', questions: [
          ['Edit Distance allowed operations:', ['Insert, Delete, Replace', 'Swap only', 'Reverse', 'Sort'], 0, '1 + min(insert, delete, replace) on mismatch.', 'Google'],
          ['In Wildcard Matching, "*" matches:', ['Exactly 1 char', 'Zero or more of ANY characters', 'Digits only', 'Letters only'], 1, 'Transition: dp[i-1][j] || dp[i][j-1].', 'Amazon'],
          ['Longest Common Substring resets dp[i][j] on mismatch to:', ['max(up, left)', '0 (must be contiguous!)', '1', '-1'], 1, 'Unlike subsequence, breaks continuity.', 'Apple']
        ]},
        { title: 'Partition DP', questions: [
          ['Matrix Chain Multiplication time complexity:', ['O(n²)', 'O(n³)', 'O(2^n)', 'O(n log n)'], 1, 'O(n²) intervals × O(n) split points.', 'Google'],
          ['Palindrome Partitioning II computes:', ['Minimum cuts so every piece is a palindrome', 'All partitions', 'Max length', 'LCS'], 0, 'Precompute palindrome table for O(n²) DP.', 'Meta'],
          ['Buy/Sell Stock IV (at most K transactions) state variables:', ['(day, transactionsRemaining, holding)', '(day) only', '(price) only', 'None'], 0, 'If K >= n/2, reduce to greedy unlimited transactions.', 'Apple']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-tries', name: 'Tries (Striver-180)', short: 'TRI', color: '#2cbb5d', dsaModule: 'Tries',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Trie Implementation II, Complete String, Distinct Substrings, Max XOR of Two Numbers & Offline Queries.',
      notes: `<h3>Core Facts</h3><ul><li>Lookup/Insert in <code>O(L)</code> where L = word length.</li><li><strong>Bitwise Trie (31→0 bits):</strong> Always take opposite bit <code>1 - bit</code> to maximize XOR!</li></ul>`,
      faqs: [{ q: 'Why insert numbers MSB→LSB (bit 31 down to 0) in a Binary Trie?', a: 'Because maximizing higher-order bits always yields a strictly larger XOR value than any combination of lower bits.', companies: ['Google', 'Apple', 'Amazon'], diff: 'Hard' }],
      tests: [
        { title: 'Trie Basics', questions: [
          ['Time complexity to insert a word of length L into a Trie:', ['O(L)', 'O(N log N)', 'O(L²)', 'O(N)'], 0, 'Independent of total dictionary size.', 'Apple'],
          ['Trie II tracks which extra counters per node?', ['endsWith & countPrefix', 'Color', 'Height', 'Weight'], 0, 'Supports countWordsEqualTo, startingWith, erase.', 'Google'],
          ['Distinct substrings of length n string using Trie:', ['n', 'Total Trie nodes inserted + 1 (empty)', 'n!', '2^n'], 1, 'Insert every suffix; each new node is a unique substring.', 'Amazon']
        ]},
        { title: 'Bitwise XOR Trie', questions: [
          ['To maximize XOR with x at bit position b, greedily try child:', ['b', '1 - b (opposite bit)', '0 always', '1 always'], 1, '1 ^ 0 = 1 sets the bit in result.', 'Google'],
          ['Traverse bits in a Binary Trie from:', ['LSB (0) to MSB (31)', 'MSB (31) down to LSB (0)', 'Middle out', 'Random'], 1, 'Highest bits dominate value.', 'Apple'],
          ['Maximum XOR With Element Queries (<= m) sorts:', ['Neither', 'Both array AND queries offline by limit m', 'By XOR result', 'Random'], 1, 'Insert only numbers <= current query limit.', 'Meta']
        ]},
        { title: 'Autocomplete & Memory', questions: [
          ['Best structure for prefix autocomplete systems:', ['HashSet', 'Trie (Prefix Tree)', 'Stack', 'Queue'], 1, 'Direct prefix walk.', 'Apple'],
          ['Main drawback of naive 26-array Trie:', ['Slow lookup', 'High memory usage for sparse nodes', 'No lowercase support', 'Cannot delete'], 1, 'Compress with Radix Tree / HashMap children.', 'Amazon'],
          ['Longest Word With All Prefixes checks every node along path has:', ['endsWith > 0 (isEnd == true)', 'count == 0', 'depth == 1', 'null'], 0, 'Every prefix must itself be a complete word.', 'Google']
        ]},
        { title: 'Trie vs HashMap', questions: [
          ['Which supports lexicographical ordering natively?', ['HashMap', 'Trie', 'Heap', 'Set'], 1, 'DFS children a→z emits sorted strings.', 'Meta'],
          ['HashMap beats Trie when:', ['Prefix queries needed', 'Only exact word lookup & tight memory', 'Autocomplete', 'Max XOR'], 1, 'Lower pointer overhead.', 'Apple'],
          ['erase(word) decrements:', ['countPrefix along path and endsWith at final node', 'Only root', 'Nothing', 'All nodes'], 0, 'O(L) soft deletion.', 'Amazon']
        ]},
        { title: 'Hard Trie Apps', questions: [
          ['Radix Tree (Compressed Trie) merges:', ['Single-child chains into one labeled edge', 'Siblings', 'Leaves only', 'Root'], 0, 'Drastically cuts memory.', 'Google'],
          ['Time complexity of Max XOR of Two Numbers with 32-bit ints:', ['O(n²)', 'O(32 · n) ≈ O(n)', 'O(n log n)', 'O(1)'], 1, 'Fixed bit width.', 'Apple'],
          ['Aho-Corasick extends Trie with:', ['Failure links for multi-pattern string search', 'Sorting', 'Heaps', 'Binary search'], 0, 'Matches dictionary patterns in one linear scan.', 'Meta']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-str', name: 'Strings (Striver-180)', short: 'STR', color: '#ffc01e', dsaModule: 'Strings',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Rabin-Karp Rolling Hash, Z-Function, KMP (LPS Array), Shortest Palindrome.',
      notes: `<h3>Linear-Time String Matching</h3><ul><li><strong>KMP:</strong> Precompute LPS array in <code>O(m)</code> → match in <code>O(n+m)</code>.</li><li><strong>Rabin-Karp:</strong> Rolling polynomial hash (verify char-by-char on hash match to handle collisions!).</li><li><strong>Shortest Palindrome:</strong> Run KMP LPS on <code>s + "#" + reverse(s)</code>!</li></ul>`,
      faqs: [{ q: 'How does KMP LPS solve Shortest Palindrome in O(n)?', a: 'Build LPS on s + "#" + reverse(s). The final LPS value gives the longest palindromic prefix of s; prepend the reverse of the remaining suffix.', companies: ['Google', 'Apple', 'Meta'], diff: 'Hard' }],
      tests: [
        { title: 'KMP & LPS Array', questions: [
          ['KMP pattern matching worst-case time complexity:', ['O(n*m)', 'O(n + m)', 'O(n log m)', 'O(m²)'], 1, 'Text pointer i never moves backward.', 'Google'],
          ['LPS[i] stores length of longest proper prefix that is also a:', ['Palindrome', 'Suffix of pattern[0..i]', 'Anagram', 'Substring'], 1, 'Longest Prefix Suffix.', 'Apple'],
          ['On mismatch at j > 0 in KMP, set j to:', ['0 always', 'lps[j - 1]', 'j + 1', 'i'], 1, 'Skips already-matched prefix.', 'Amazon']
        ]},
        { title: 'Rabin-Karp', questions: [
          ['Rabin-Karp average time complexity:', ['O(n + m)', 'O(n*m)', 'O(n²)', 'O(log n)'], 0, 'O(1) rolling hash slide.', 'Meta'],
          ['When rolling hash matches, why still compare characters?', ['Avoid spurious hash collisions', 'Faster', 'Required by ASCII', 'No reason'], 0, 'Two strings can share same hash mod Q.', 'Apple'],
          ['Worst-case Rabin-Karp with bad modulo/hash:', ['O(1)', 'O(n + m)', 'O(n*m)', 'O(log n)'], 2, 'Spurious hits at every offset.', 'Google']
        ]},
        { title: 'Z-Algorithm', questions: [
          ['Z[i] represents length of longest substring starting at i matching:', ['Suffix of S', 'Prefix of S', 'Reverse of S', 'Middle of S'], 1, 'Pattern search runs on P + "$" + T.', 'Amazon'],
          ['Time complexity of computing Z-array:', ['O(n²)', 'O(n)', 'O(n log n)', 'O(log n)'], 1, 'Reuses [L, R] Z-box window.', 'Google'],
          ['Why insert sentinel "$" between P and T?', ['Faster', 'Prevents matches crossing boundary past length |P|', 'Sorting', 'Lowercase'], 1, 'Guarantees exact pattern matches where Z[i] == |P|.', 'Apple']
        ]},
        { title: 'Shortest Palindrome', questions: [
          ['Shortest Palindrome concatenates:', ['s + reverse(s)', 's + "#" + reverse(s)', 's + s', 'reverse(s)'], 1, 'Sentinel prevents prefix overflowing past |s|.', 'Meta'],
          ['What does lps.back() reveal on s + "#" + reverse(s)?', ['Longest palindromic prefix length', 'Total chars', 'Vowels', 'Duplicates'], 0, 'Remaining suffix reversed is prepended.', 'Apple'],
          ['Naive Shortest Palindrome complexity:', ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], 1, 'KMP cuts it to O(n).', 'Google']
        ]},
        { title: 'FAANG String Check', questions: [
          ['To check if B is a rotation of A in O(n):', ['Check len(A)==len(B) && (A+A).includes(B)', 'Sort both', 'Compare first char', 'Reverse'], 0, 'Every rotation is a substring of A+A.', 'Amazon'],
          ['Recommended prime modulo in Rabin-Karp to minimize collisions:', ['10', 'Large prime (e.g. 1e9+7) or double hash', '2', '26'], 1, 'Drastically reduces false positives.', 'Google'],
          ['KMP extra space complexity:', ['O(1)', 'O(m) for LPS array', 'O(n²)', 'O(n*m)'], 1, 'Proportional to pattern length m.', 'Apple']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-bit', name: 'Bit Manipulation', short: 'BIT', color: '#4da6ff', dsaModule: 'Bit Manipulation',
      companies: ['Apple', 'Google', 'Amazon', 'Meta'],
      summary: 'Power Set Bitmask, Single Number II & III, Repeating & Missing Number.',
      notes: `<h3>Essential Tricks</h3><ul><li>Clear lowest set bit: <code>n = n &amp; (n - 1)</code></li><li>Isolate rightmost set bit: <code>n &amp; -n</code></li><li>Power of 2 test: <code>n &gt; 0 &amp;&amp; (n &amp; (n - 1)) === 0</code></li></ul>`,
      faqs: [{ q: 'How do you separate the two unique numbers in Single Number III?', a: 'XOR all numbers to get a ^ b. Find any differing set bit using diff = xorAll & -xorAll, then partition numbers by (num & diff) into two buckets and XOR each bucket.', companies: ['Apple', 'Google', 'Meta'], diff: 'Hard' }],
      tests: [
        { title: 'Core Bit Tricks', questions: [
          ['What does n & (n - 1) do?', ['Sets lowest bit', 'Clears rightmost set bit', 'Doubles n', 'Inverts n'], 1, 'Powers Brian Kernighan’s popcount.', 'Apple'],
          ['What does n & (-n) isolate?', ['MSB', 'Rightmost set bit (LSB 1)', 'Parity', 'Sign only'], 1, 'Two’s complement trick.', 'Google'],
          ['Check if positive integer n is a power of 2:', ['n % 2 == 0', '(n & (n - 1)) == 0', 'n ^ 2 == 0', 'n | 1 == 0'], 1, 'Powers of 2 have exactly one set bit.', 'Amazon']
        ]},
        { title: 'Single Number Series', questions: [
          ['In Single Number II (others appear 3×), count each bit position modulo:', ['2', '3', '4', '10'], 1, 'Remaining mod-3 bits reconstruct the unique number.', 'Meta'],
          ['Single Number III (two unique numbers) runs in:', ['O(n) time, O(1) space', 'O(n log n)', 'O(n²)', 'O(n) space'], 0, 'XOR-all then split by rightmost set bit.', 'Apple'],
          ['In Single Number I (others 2×), XORing all gives:', ['0', 'The unique number', 'Sum', 'Max'], 1, 'Pairs cancel via x ^ x = 0.', 'Google']
        ]},
        { title: 'Bitmask Power Set', questions: [
          ['Bitmask power set iterates mask from:', ['0 to n', '0 to (1 << n) - 1', '1 to n²', '0 to n!'], 1, 'Each bit represents element inclusion.', 'Amazon'],
          ['Check if i-th bit is set in mask:', ['(mask >> i) & 1', 'mask + i', 'mask / i', 'mask ^ 1'], 0, 'Standard bit test.', 'Apple'],
          ['Time complexity of bitmask Power Set:', ['O(n)', 'O(n · 2^n)', 'O(n²)', 'O(log n)'], 1, '2^n subsets × n bit checks.', 'Meta']
        ]},
        { title: 'Repeating & Missing', questions: [
          ['Find repeating & missing in 1..N using XOR starts by XORing:', ['Array elements AND 1..N', 'Only array', 'Only 1..N', 'Pairs'], 0, 'Yields missing ^ repeating.', 'Google'],
          ['Overflow-free method for Repeating & Missing:', ['Sum squares', 'XOR partitioning', 'Bubble sort', 'Recursion'], 1, 'Avoids n³ intermediate values.', 'Apple'],
          ['Right-shifting positive int by 1 equals:', ['Multiply by 2', 'Integer divide by 2', 'Add 1', 'Mod 2'], 1, 'Floor division by 2.', 'Amazon']
        ]},
        { title: 'Fast Drill', questions: [
          ['XOR is commutative and associative?', ['Yes', 'No', 'Only for negatives', 'Only for 8-bit'], 0, 'Order does not matter.', 'Apple'],
          ['Swap a and b without temp variable:', ['a^=b; b^=a; a^=b;', 'a+=a', 'a&=b', 'a|=b'], 0, 'Safe only when &a != &b.', 'Google'],
          ['Number of bits to flip converting A to B equals popcount of:', ['A & B', 'A | B', 'A ^ B', 'A + B'], 2, 'XOR highlights differing positions.', 'Meta']
        ]}
      ]
    }),

    buildDsaChapter({
      id: 'dsa-math', name: 'Mathematics (Striver-180)', short: 'MTH', color: '#2cbb5d', dsaModule: 'Mathematics',
      companies: ['Apple', 'Google', 'Amazon', 'Microsoft'],
      summary: 'Sieve of Eratosthenes, Prime Factorization, Modular Exponentiation, GCD/Euclidean Algorithm.',
      notes: `<h3>Core Formula</h3><ul><li><strong>Sieve of Eratosthenes:</strong> Mark multiples starting at <code>i * i</code> → <code>O(n log log n)</code>!</li><li><strong>Euclidean GCD:</strong> <code>gcd(a, b) = gcd(b, a % b)</code> → <code>O(log min(a, b))</code>.</li></ul>`,
      faqs: [{ q: 'Why does Sieve of Eratosthenes start crossing out multiples at i * i instead of 2 * i?', a: 'Every smaller multiple k * i (where k < i) has a prime factor <= k < i, so it was already marked in an earlier pass.', companies: ['Google', 'Apple', 'Amazon'], diff: 'Easy' }],
      tests: [
        { title: 'Sieve of Eratosthenes', questions: [
          ['Time complexity of Sieve of Eratosthenes up to N:', ['O(N²)', 'O(N log N)', 'O(N log log N)', 'O(√N)'], 2, 'Classic tight prime sieve bound.', 'Google'],
          ['When marking multiples of prime p, start at:', ['p', '2*p', 'p*p', 'p+1'], 2, 'Smaller multiples already eliminated.', 'Apple'],
          ['Outer loop of Sieve only needs to run while:', ['i < N', 'i * i <= N', 'i < N/2', 'i < 10'], 1, 'Any composite <= N has a factor <= √N.', 'Amazon']
        ]},
        { title: 'GCD & LCM', questions: [
          ['Euclidean algorithm GCD(a, b) runs in:', ['O(min(a,b))', 'O(log min(a, b))', 'O(1)', 'O(n²)'], 1, 'Remainders shrink exponentially.', 'Google'],
          ['Relation between GCD and LCM:', ['LCM = (a / GCD) * b', 'LCM = a + b', 'LCM = a * b * GCD', 'None'], 0, 'Divide before multiplying to prevent overflow.', 'Apple'],
          ['Two numbers are coprime when GCD(a, b) equals:', ['0', '1', '2', 'a'], 1, 'No common prime factors.', 'Microsoft']
        ]},
        { title: 'Binary Exponentiation', questions: [
          ['Compute a^b mod M in O(log b) using:', ['Linear loop', 'Binary Exponentiation (squaring)', 'Sorting', 'Sieve'], 1, 'Square base and multiply into result on set bits.', 'Amazon'],
          ['If a >= M, reduce first using:', ['a % M', 'a / M', 'a - 1', 'sqrt(a)'], 0, 'Keeps intermediate values bounded.', 'Google'],
          ['Under prime mod M, modular inverse of a (Fermat’s Little Theorem) is:', ['a^(M-2) mod M', 'a^(M) mod M', '1/a', 'a*M'], 0, 'Valid when M is prime and a % M != 0.', 'Apple']
        ]},
        { title: 'Primes & Divisors', questions: [
          ['Trial division primality test runs in:', ['O(n)', 'O(√n)', 'O(log n)', 'O(n²)'], 1, 'Check divisors up to √n.', 'Microsoft'],
          ['Smallest Prime Factor (SPF) sieve factors any query X <= N in:', ['O(X)', 'O(√X)', 'O(log X)', 'O(1)'], 2, 'Repeatedly divide X by spf[X].', 'Google'],
          ['Number of divisors of 2³ × 3²:', ['5', '6', '12', '18'], 2, '(3 + 1) × (2 + 1) = 12.', 'Amazon']
        ]},
        { title: 'Modular Arithmetic', questions: [
          ['Avoid negative modulo in C++/JS via:', ['((a % M) + M) % M', 'abs(a)', 'a % M', '-a'], 0, 'Normalizes result into [0, M-1].', 'Apple'],
          ['Standard competitive-programming prime modulus:', ['100', '10⁹ + 7', '256', '1000'], 1, 'Fits squared products safely in 64-bit integer.', 'Google'],
          ['Trailing zeros in N! come from counting factors of:', ['2', '5 (sum floor(N / 5^k))', '3', '7'], 1, 'Factors of 2 are always more abundant than 5.', 'Amazon']
        ]}
      ]
    })
  ];
})();
