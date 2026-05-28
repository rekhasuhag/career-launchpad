const dsaProblems = [
  // Arrays
  {
    id: "dsa-arr-1",
    topic: "Arrays",
    title: "Two Sum",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/two-sum/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/two-sum-key-pair5622/1",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target."
  },
  {
    id: "dsa-arr-2",
    topic: "Arrays",
    title: "Maximum Subarray (Kadane's Algorithm)",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/maximum-subarray/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/kadanes-algorithm-1587115620/1",
    description: "Find the contiguous subarray (containing at least one number) which has the largest sum and return its sum."
  },
  {
    id: "dsa-arr-3",
    topic: "Arrays",
    title: "Merge Intervals",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/merge-intervals/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/overlapping-intervals--170633/1",
    description: "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals."
  },
  {
    id: "dsa-arr-4",
    topic: "Arrays",
    title: "Next Permutation",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/next-permutation/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/next-permutation5226/1",
    description: "Rearrange numbers into the lexicographically next greater permutation of numbers."
  },
  {
    id: "dsa-arr-5",
    topic: "Arrays",
    title: "Sort Colors (0s, 1s, 2s)",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/sort-colors/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/sort-an-array-of-0s-1s-and-2s4214/1",
    description: "Sort an array of 0s, 1s, and 2s in-place without using library functions."
  },
  {
    id: "dsa-arr-6",
    topic: "Arrays",
    title: "Trapping Rain Water",
    difficulty: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/trapping-rain-water/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/trapping-rain-water-1587115621/1",
    description: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining."
  },

  // Strings
  {
    id: "dsa-str-1",
    topic: "Strings",
    title: "Reverse String",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/reverse-string/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/reverse-a-string/1",
    description: "Write a function that reverses a string. The input string is given as an array of characters."
  },
  {
    id: "dsa-str-2",
    topic: "Strings",
    title: "Valid Anagram",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/valid-anagram/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/anagram-1587115620/1",
    description: "Given two strings s and t, return true if t is an anagram of s, and false otherwise."
  },
  {
    id: "dsa-str-3",
    topic: "Strings",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/length-of-the-longest-substring3036/1",
    description: "Find the length of the longest substring without repeating characters."
  },
  {
    id: "dsa-str-4",
    topic: "Strings",
    title: "Longest Palindromic Substring",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/longest-palindromic-substring/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/longest-palindrome-in-a-string1956/1",
    description: "Given a string s, return the longest palindromic substring in s."
  },
  {
    id: "dsa-str-5",
    topic: "Strings",
    title: "Minimum Window Substring",
    difficulty: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/minimum-window-substring/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/smallest-window-in-a-string-containing-all-the-characters-of-another-string-1587115621/1",
    description: "Given two strings s and t, return the minimum window substring of s such that every character in t is included."
  },

  // Linked Lists
  {
    id: "dsa-ll-1",
    topic: "Linked Lists",
    title: "Reverse a Linked List",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/reverse-linked-list/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/reverse-a-linked-list/1",
    description: "Reverse a singly linked list and return its head."
  },
  {
    id: "dsa-ll-2",
    topic: "Linked Lists",
    title: "Detect Cycle in a Linked List",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/detect-loop-in-linked-list/1",
    description: "Determine if the linked list has a cycle in it."
  },
  {
    id: "dsa-ll-3",
    topic: "Linked Lists",
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/merge-two-sorted-lists/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/merge-two-sorted-linked-lists/1",
    description: "Merge two sorted linked lists and return it as a new sorted list."
  },
  {
    id: "dsa-ll-4",
    topic: "Linked Lists",
    title: "Remove N-th Node From End of List",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/remove-nth-node-from-end-of-linked-list/1",
    description: "Given the head of a linked list, remove the nth node from the end of the list and return its head."
  },
  {
    id: "dsa-ll-5",
    topic: "Linked Lists",
    title: "Merge k Sorted Lists",
    difficulty: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/merge-k-sorted-lists/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/merge-k-sorted-linked-lists/1",
    description: "Merge k sorted linked lists and return it as one sorted list."
  },

  // Trees
  {
    id: "dsa-tree-1",
    topic: "Trees",
    title: "Binary Tree Inorder Traversal",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/inorder-traversal/1",
    description: "Given the root of a binary tree, return the inorder traversal of its nodes' values."
  },
  {
    id: "dsa-tree-2",
    topic: "Trees",
    title: "Invert Binary Tree",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/invert-binary-tree/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/mirror-tree/1",
    description: "Given the root of a binary tree, invert the tree, and return its root."
  },
  {
    id: "dsa-tree-3",
    topic: "Trees",
    title: "Lowest Common Ancestor of a BST",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/lowest-common-ancestor-in-a-bst/1",
    description: "Find the lowest common ancestor (LCA) node of two given nodes in a BST."
  },
  {
    id: "dsa-tree-4",
    topic: "Trees",
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/level-order-traversal/1",
    description: "Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level)."
  },
  {
    id: "dsa-tree-5",
    topic: "Trees",
    title: "Binary Tree Maximum Path Sum",
    difficulty: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/maximum-path-sum-from-any-node/1",
    description: "Find the maximum path sum of any non-empty path in a binary tree."
  },

  // Graphs
  {
    id: "dsa-graph-1",
    topic: "Graphs",
    title: "Breadth First Search (BFS)",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/clone-graph/", // Standard conceptual graph problem
    gfgUrl: "https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1",
    description: "Implement Breadth First Search traversal of a graph starting from source node."
  },
  {
    id: "dsa-graph-2",
    topic: "Graphs",
    title: "Depth First Search (DFS)",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/clone-graph/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1",
    description: "Implement Depth First Search traversal of a graph."
  },
  {
    id: "dsa-graph-3",
    topic: "Graphs",
    title: "Number of Islands",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/number-of-islands/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/find-by-number-of-islands/1",
    description: "Given an m x n 2D binary grid which represents a map of '1's (land) and '0's (water), return the number of islands."
  },
  {
    id: "dsa-graph-4",
    topic: "Graphs",
    title: "Course Schedule (Cycle Detection)",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/course-schedule/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
    description: "Determine if you can finish all courses given the dependency list. Equivalent to cycle detection in a directed graph."
  },
  {
    id: "dsa-graph-5",
    topic: "Graphs",
    title: "Dijkstra's Algorithm (Shortest Path)",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/network-delay-time/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
    description: "Given a weighted, undirected graph, find the shortest paths from a source vertex to all other vertices."
  },

  // Dynamic Programming
  {
    id: "dsa-dp-1",
    topic: "Dynamic Programming",
    title: "Climbing Stairs",
    difficulty: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/climbing-stairs/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/climb-stairs-1587115620/1",
    description: "It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?"
  },
  {
    id: "dsa-dp-2",
    topic: "Dynamic Programming",
    title: "Coin Change",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/coin-change/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/coin-change2448/1",
    description: "Return the fewest number of coins that you need to make up a given amount. If that amount of money cannot be made up, return -1."
  },
  {
    id: "dsa-dp-3",
    topic: "Dynamic Programming",
    title: "Longest Common Subsequence",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/longest-common-subsequence/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/longest-common-subsequence-1587115620/1",
    description: "Given two strings text1 and text2, return the length of their longest common subsequence."
  },
  {
    id: "dsa-dp-4",
    topic: "Dynamic Programming",
    title: "0/1 Knapsack Problem",
    difficulty: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/partition-equal-subset-sum/", // Similar DP concept
    gfgUrl: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
    description: "Given weights and values of N items, put these items in a knapsack of capacity W to get the maximum total value in the knapsack."
  },
  {
    id: "dsa-dp-5",
    topic: "Dynamic Programming",
    title: "Edit Distance",
    difficulty: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/edit-distance/",
    gfgUrl: "https://www.geeksforgeeks.org/problems/edit-distance3702/1",
    description: "Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2 (insert, delete, or replace)."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { dsaProblems };
} else {
  window.dsaProblems = dsaProblems;
}
