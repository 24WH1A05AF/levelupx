// Question bank organized by topic, type, and difficulty (1=easy, 2=medium, 3=hard)

const questionBank = {
  mcq: [
    // Data Structures
    {
      id: "mcq-1", topic: "data-structures", difficulty: 1,
      question: "Which data structure uses LIFO (Last In, First Out) principle?",
      options: ["Queue", "Stack", "Linked List", "Tree"],
      answer: "Stack",
      explanation: "A Stack follows LIFO — the last element pushed is the first to be popped."
    },
    {
      id: "mcq-2", topic: "data-structures", difficulty: 1,
      question: "What is the time complexity of accessing an element in an array by index?",
      options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
      answer: "O(1)",
      explanation: "Arrays provide O(1) random access because memory addresses are computed directly."
    },
    {
      id: "mcq-3", topic: "data-structures", difficulty: 2,
      question: "Which traversal of a Binary Search Tree visits nodes in sorted order?",
      options: ["Pre-order", "Post-order", "In-order", "Level-order"],
      answer: "In-order",
      explanation: "In-order traversal (Left → Root → Right) visits BST nodes in ascending sorted order."
    },
    {
      id: "mcq-4", topic: "data-structures", difficulty: 2,
      question: "What is the worst-case time complexity of inserting into a Hash Table?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answer: "O(n)",
      explanation: "In the worst case (all keys collide), insertion degrades to O(n) due to chaining or probing."
    },
    {
      id: "mcq-5", topic: "data-structures", difficulty: 3,
      question: "In a Red-Black Tree, what is the maximum height relative to the number of nodes n?",
      options: ["log₂(n)", "2·log₂(n+1)", "n/2", "√n"],
      answer: "2·log₂(n+1)",
      explanation: "A Red-Black Tree guarantees height ≤ 2·log₂(n+1), ensuring O(log n) operations."
    },
    // Algorithms
    {
      id: "mcq-6", topic: "algorithms", difficulty: 1,
      question: "What is the best-case time complexity of Bubble Sort?",
      options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
      answer: "O(n)",
      explanation: "With an optimized Bubble Sort, a nearly-sorted array requires only O(n) comparisons."
    },
    {
      id: "mcq-7", topic: "algorithms", difficulty: 2,
      question: "Which algorithm paradigm does Merge Sort use?",
      options: ["Greedy", "Dynamic Programming", "Divide and Conquer", "Backtracking"],
      answer: "Divide and Conquer",
      explanation: "Merge Sort recursively divides the array and merges sorted halves — classic Divide and Conquer."
    },
    {
      id: "mcq-8", topic: "algorithms", difficulty: 2,
      question: "Dijkstra's algorithm fails when edge weights are:",
      options: ["Very large", "Negative", "Fractional", "Zero"],
      answer: "Negative",
      explanation: "Negative edges break Dijkstra's greedy assumption; use Bellman-Ford for negative weights."
    },
    {
      id: "mcq-9", topic: "algorithms", difficulty: 3,
      question: "The time complexity of the Floyd-Warshall algorithm is:",
      options: ["O(V²)", "O(V³)", "O(E log V)", "O(V·E)"],
      answer: "O(V³)",
      explanation: "Floyd-Warshall uses three nested loops over all vertices, giving O(V³) complexity."
    },
    // OOP
    {
      id: "mcq-10", topic: "oop", difficulty: 1,
      question: "Which OOP principle allows a class to inherit properties from another class?",
      options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"],
      answer: "Inheritance",
      explanation: "Inheritance lets a subclass acquire attributes and methods from a parent class."
    },
    {
      id: "mcq-11", topic: "oop", difficulty: 2,
      question: "Which SOLID principle states that a class should have only one reason to change?",
      options: ["Open/Closed", "Liskov Substitution", "Single Responsibility", "Dependency Inversion"],
      answer: "Single Responsibility",
      explanation: "SRP: each class should have one job, making code easier to maintain and test."
    },
    {
      id: "mcq-12", topic: "oop", difficulty: 3,
      question: "Which design pattern provides a surrogate or placeholder for another object to control access?",
      options: ["Decorator", "Adapter", "Proxy", "Facade"],
      answer: "Proxy",
      explanation: "The Proxy pattern wraps an object to add access control, lazy loading, or logging."
    },
    // Databases
    {
      id: "mcq-13", topic: "databases", difficulty: 1,
      question: "What does SQL stand for?",
      options: ["Structured Query Language", "Simple Query Logic", "Sequential Query List", "Standard Query Link"],
      answer: "Structured Query Language",
      explanation: "SQL (Structured Query Language) is the standard language for relational database management."
    },
    {
      id: "mcq-14", topic: "databases", difficulty: 2,
      question: "Which normal form eliminates transitive dependencies?",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      answer: "3NF",
      explanation: "Third Normal Form (3NF) removes transitive dependencies where non-key attributes depend on other non-key attributes."
    },
    {
      id: "mcq-15", topic: "databases", difficulty: 3,
      question: "In the CAP theorem, which two properties does a partition-tolerant system sacrifice during a network partition?",
      options: ["Consistency only", "Availability only", "Either Consistency or Availability", "Both Consistency and Availability"],
      answer: "Either Consistency or Availability",
      explanation: "CAP theorem states a distributed system can guarantee at most two of: Consistency, Availability, Partition Tolerance."
    },
  ],

  coding: [
    {
      id: "code-1", topic: "arrays", difficulty: 1,
      title: "Two Sum",
      question: "Given an array of integers and a target sum, return the indices of the two numbers that add up to the target. Each input has exactly one solution.",
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "nums[0] + nums[1] = 9" },
        { input: "nums = [3, 2, 4], target = 6", output: "[1, 2]" }
      ],
      starterCode: {
        python: "def two_sum(nums, target):\n    # Write your solution here\n    pass",
        javascript: "function twoSum(nums, target) {\n    // Write your solution here\n}",
        java: "public int[] twoSum(int[] nums, int target) {\n    // Write your solution here\n    return new int[]{};\n}"
      },
      hints: ["Consider using a hash map to store visited numbers.", "For each number, check if (target - number) exists in the map."],
      testCases: [
        { input: [[2,7,11,15], 9], expected: [0,1] },
        { input: [[3,2,4], 6], expected: [1,2] },
        { input: [[3,3], 6], expected: [0,1] }
      ]
    },
    {
      id: "code-2", topic: "strings", difficulty: 1,
      title: "Valid Palindrome",
      question: "Given a string, determine if it is a palindrome considering only alphanumeric characters and ignoring cases. Return true if it is a palindrome, false otherwise.",
      examples: [
        { input: '"A man, a plan, a canal: Panama"', output: "true" },
        { input: '"race a car"', output: "false" }
      ],
      starterCode: {
        python: "def is_palindrome(s):\n    # Write your solution here\n    pass",
        javascript: "function isPalindrome(s) {\n    // Write your solution here\n}",
        java: "public boolean isPalindrome(String s) {\n    // Write your solution here\n    return false;\n}"
      },
      hints: ["Filter out non-alphanumeric characters first.", "Use two pointers from both ends."],
      testCases: []
    },
    {
      id: "code-3", topic: "linked-lists", difficulty: 2,
      title: "Reverse a Linked List",
      question: "Given the head of a singly linked list, reverse the list, and return the reversed list. Try to solve it both iteratively and recursively.",
      examples: [
        { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" },
        { input: "head = [1,2]", output: "[2,1]" }
      ],
      starterCode: {
        python: "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverse_list(head):\n    # Write your solution here\n    pass",
        javascript: "function reverseList(head) {\n    // Write your solution here\n}",
        java: "public ListNode reverseList(ListNode head) {\n    // Write your solution here\n    return null;\n}"
      },
      hints: ["Keep track of previous, current, and next nodes.", "For recursion, think: what is the base case?"],
      testCases: []
    },
    {
      id: "code-4", topic: "trees", difficulty: 2,
      title: "Maximum Depth of Binary Tree",
      question: "Given the root of a binary tree, return its maximum depth. The maximum depth is the number of nodes along the longest path from the root to the farthest leaf node.",
      examples: [
        { input: "root = [3,9,20,null,null,15,7]", output: "3" },
        { input: "root = [1,null,2]", output: "2" }
      ],
      starterCode: {
        python: "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef max_depth(root):\n    # Write your solution here\n    pass",
        javascript: "function maxDepth(root) {\n    // Write your solution here\n}",
        java: "public int maxDepth(TreeNode root) {\n    // Write your solution here\n    return 0;\n}"
      },
      hints: ["This is naturally recursive.", "The depth of a node is 1 + max(depth(left), depth(right))."],
      testCases: []
    },
    {
      id: "code-5", topic: "dynamic-programming", difficulty: 3,
      title: "Longest Common Subsequence",
      question: "Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0. A subsequence of a string is a new string generated from the original string with some characters deleted without changing the relative order of the remaining characters.",
      examples: [
        { input: 'text1 = "abcde", text2 = "ace"', output: "3", explanation: 'LCS is "ace"' },
        { input: 'text1 = "abc", text2 = "abc"', output: "3" }
      ],
      starterCode: {
        python: "def longest_common_subsequence(text1, text2):\n    # Write your solution here\n    pass",
        javascript: "function longestCommonSubsequence(text1, text2) {\n    // Write your solution here\n}",
        java: "public int longestCommonSubsequence(String text1, String text2) {\n    // Write your solution here\n    return 0;\n}"
      },
      hints: ["Build a 2D DP table.", "dp[i][j] = LCS of text1[:i] and text2[:j]."],
      testCases: []
    },
  ],

  descriptive: [
    {
      id: "desc-1", topic: "data-structures", difficulty: 1,
      question: "Explain the difference between a Stack and a Queue. Provide real-world examples of each.",
      rubric: ["Definition of Stack with LIFO", "Definition of Queue with FIFO", "At least one real-world example each", "Clear comparison"],
      expectedLength: "150-250 words"
    },
    {
      id: "desc-2", topic: "algorithms", difficulty: 1,
      question: "What is Big O notation? Why is it important in algorithm analysis? Give examples of common time complexities.",
      rubric: ["Definition of Big O", "Purpose in algorithm analysis", "At least 3 examples (O(1), O(n), O(n²))", "Practical relevance explained"],
      expectedLength: "200-300 words"
    },
    {
      id: "desc-3", topic: "oop", difficulty: 2,
      question: "Explain the four pillars of Object-Oriented Programming with code examples for each.",
      rubric: ["Encapsulation explained with example", "Abstraction explained with example", "Inheritance explained with example", "Polymorphism explained with example", "Code snippets present"],
      expectedLength: "300-450 words"
    },
    {
      id: "desc-4", topic: "algorithms", difficulty: 2,
      question: "Compare and contrast BFS (Breadth-First Search) and DFS (Depth-First Search). When would you prefer one over the other?",
      rubric: ["BFS explanation and complexity", "DFS explanation and complexity", "Key differences highlighted", "Specific use cases for each", "Practical scenarios given"],
      expectedLength: "250-350 words"
    },
    {
      id: "desc-5", topic: "databases", difficulty: 3,
      question: "Explain ACID properties in database transactions. Why are they critical for data integrity? Provide scenarios where each property matters.",
      rubric: ["Atomicity defined with scenario", "Consistency defined with scenario", "Isolation defined with scenario", "Durability defined with scenario", "Overall importance articulated"],
      expectedLength: "350-500 words"
    },
    {
      id: "desc-6", topic: "system-design", difficulty: 3,
      question: "Design a URL shortening service like bit.ly. Discuss the system architecture, database design, and how you would handle scalability.",
      rubric: ["Core requirements identified", "High-level architecture described", "Database schema proposed", "Scalability considerations (caching, load balancing)", "Potential bottlenecks addressed"],
      expectedLength: "400-600 words"
    },
  ]
};

module.exports = questionBank;
