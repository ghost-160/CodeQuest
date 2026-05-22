import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

type StarterBundle = {
  javascript: string
  python: string
  c: string
  cpp: string
  java: string
}

function starterCode(bundle: StarterBundle): string {
  return JSON.stringify(bundle)
}

const problems = [
  {
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "EASY" as const,
    description:
      "Given an integer array nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume each input has exactly one solution.",
    tags: ["Array", "HashMap"],
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    ],
    starterCode: starterCode({
      javascript: `function twoSum(nums, target) {\n  // Return [i, j]\n}`,
      python: `def two_sum(nums, target):\n    # Return [i, j]\n    pass`,
      c: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    // Allocate and return indices\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Return indices\n    }\n};`,
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Return indices\n        return new int[0];\n    }\n}`,
    }),
  },
  {
    title: "Palindrome Check",
    slug: "palindrome-check",
    difficulty: "EASY" as const,
    description: "Given a string s, return true if it is a palindrome, otherwise false.",
    tags: ["String"],
    examples: [
      { input: "madam", stdin: "madam", output: "true" },
      { input: "hello", stdin: "hello", output: "false" },
    ],
    starterCode: starterCode({
      javascript: `function isPalindrome(s) {\n  // Write your solution\n}`,
      python: `def is_palindrome(s):\n    pass`,
      c: `bool isPalindrome(char* s) {\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool isPalindrome(string s) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isPalindrome(String s) {\n        return false;\n    }\n}`,
    }),
  },
  {
    title: "Binary Search",
    slug: "binary-search",
    difficulty: "MEDIUM" as const,
    description:
      "Given a sorted array of distinct integers and a target, return the index of target or -1.",
    tags: ["Array", "Binary Search"],
    examples: [{ input: "nums = [1,2,3,4,5], target = 4", output: "3" }],
    starterCode: starterCode({
      javascript: `function binarySearch(nums, target) {\n  // Return index or -1\n}`,
      python: `def binary_search(nums, target):\n    pass`,
      c: `int binarySearch(int* nums, int numsSize, int target) {\n    return -1;\n}`,
      cpp: `class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        return -1;\n    }\n};`,
      java: `class Solution {\n    public int search(int[] nums, int target) {\n        return -1;\n    }\n}`,
    }),
  },
  {
    title: "Reverse Linked List",
    slug: "reverse-linked-list",
    difficulty: "EASY" as const,
    description: "Reverse a singly linked list and return the new head.",
    tags: ["Linked List"],
    examples: [{ input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" }],
    starterCode: starterCode({
      javascript: `function reverseList(head) {\n  // head is ListNode | null\n}`,
      python: `def reverse_list(head):\n    pass`,
      c: `struct ListNode* reverseList(struct ListNode* head) {\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        return nullptr;\n    }\n};`,
      java: `class Solution {\n    public ListNode reverseList(ListNode head) {\n        return null;\n    }\n}`,
    }),
  },
  {
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    difficulty: "EASY" as const,
    description:
      'Given a string containing only "(", ")", "{", "}", "[" and "]", determine if the input is valid.',
    tags: ["String", "Stack"],
    examples: [{ input: 's = "()[]{}"', output: "true" }],
    starterCode: starterCode({
      javascript: `function isValid(s) {\n}`,
      python: `def is_valid(s):\n    pass`,
      c: `bool isValid(char* s) {\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool isValid(string s) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isValid(String s) {\n        return false;\n    }\n}`,
    }),
  },
  {
    title: "Queue Using Stacks",
    slug: "queue-using-stacks",
    difficulty: "MEDIUM" as const,
    description:
      "Implement a FIFO queue using only stack operations (push/pop on stacks).",
    tags: ["Stack", "Queue", "Design"],
    examples: [
      { input: "push(1), push(2), peek(), pop()", output: "1, 1, 2" },
    ],
    starterCode: starterCode({
      javascript: `class MyQueue {\n  constructor() {}\n  push(x) {}\n  pop() { return -1; }\n  peek() { return -1; }\n  empty() { return true; }\n}`,
      python: `class MyQueue:\n    def __init__(self):\n        pass\n    def push(self, x):\n        pass\n    def pop(self):\n        pass`,
      c: `// Implement queue API as required by your tests`,
      cpp: `class MyQueue {\npublic:\n    MyQueue() {}\n    void push(int x) {}\n    int pop() { return -1; }\n};`,
      java: `class MyQueue {\n    public MyQueue() {}\n    public void push(int x) {}\n    public int pop() { return -1; }\n}`,
    }),
  },
  {
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    difficulty: "MEDIUM" as const,
    description:
      "Given an integer array nums, find the contiguous subarray with the largest sum and return that sum.",
    tags: ["Array", "Dynamic Programming", "Sliding Window"],
    examples: [{ input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6" }],
    starterCode: starterCode({
      javascript: `function maxSubArray(nums) {\n}`,
      python: `def max_sub_array(nums):\n    pass`,
      c: `int maxSubArray(int* nums, int numsSize) {\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxSubArray(int[] nums) {\n        return 0;\n    }\n}`,
    }),
  },
  {
    title: "Longest Substring Without Repeating",
    slug: "longest-substring-without-repeating",
    difficulty: "MEDIUM" as const,
    description:
      "Given a string s, find the length of the longest substring without repeating characters.",
    tags: ["String", "Sliding Window", "HashMap"],
    examples: [{ input: 's = "abcabcbb"', output: "3" }],
    starterCode: starterCode({
      javascript: `function lengthOfLongestSubstring(s) {\n}`,
      python: `def length_of_longest_substring(s):\n    pass`,
      c: `int lengthOfLongestSubstring(char* s) {\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}`,
    }),
  },
  {
    title: "Factorial",
    slug: "factorial",
    difficulty: "EASY" as const,
    description:
      "Given a non-negative integer n, return n! (factorial). Assume the result fits in a 64-bit signed integer for small n.",
    tags: ["Math", "Recursion"],
    examples: [{ input: "5", stdin: "5", output: "120" }],
    starterCode: starterCode({
      javascript: `const fs = require("fs");\nconst n = Number(fs.readFileSync(0, "utf8").trim());\nfunction factorial(x) {\n  if (x <= 1) return 1;\n  return x * factorial(x - 1);\n}\nconsole.log(factorial(n));`,
      python: `import sys\nn = int(sys.stdin.read().strip())\ndef factorial(x):\n    if x <= 1:\n        return 1\n    return x * factorial(x - 1)\nprint(factorial(n))`,
      c: `long long factorial(int n) {\n    return 1;\n}`,
      cpp: `class Solution {\npublic:\n    long long factorial(int n) {\n        return 1;\n    }\n};`,
      java: `class Solution {\n    public long factorial(int n) {\n        return 1;\n    }\n}`,
    }),
  },
  {
    title: "Maximum Depth of Binary Tree",
    slug: "max-depth-binary-tree",
    difficulty: "EASY" as const,
    description:
      "Given the root of a binary tree, return its maximum depth (number of nodes along the longest path from root to leaf).",
    tags: ["Tree", "DFS", "Recursion"],
    examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "3" }],
    starterCode: starterCode({
      javascript: `function maxDepth(root) {\n}`,
      python: `def max_depth(root):\n    pass`,
      c: `int maxDepth(struct TreeNode* root) {\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxDepth(TreeNode root) {\n        return 0;\n    }\n}`,
    }),
  },
  {
    title: "Invert Binary Tree",
    slug: "invert-binary-tree",
    difficulty: "EASY" as const,
    description: "Invert a binary tree (swap left and right children at every node) and return the root.",
    tags: ["Tree", "DFS"],
    examples: [{ input: "root = [4,2,7,1,3,6,9]", output: "[4,7,2,9,6,3,1]" }],
    starterCode: starterCode({
      javascript: `function invertTree(root) {\n}`,
      python: `def invert_tree(root):\n    pass`,
      c: `struct TreeNode* invertTree(struct TreeNode* root) {\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        return nullptr;\n    }\n};`,
      java: `class Solution {\n    public TreeNode invertTree(TreeNode root) {\n        return null;\n    }\n}`,
    }),
  },
  {
    title: "Number of Islands",
    slug: "number-of-islands",
    difficulty: "MEDIUM" as const,
    description:
      'Given an m x n grid of "1" (land) and "0" (water), return the number of islands.',
    tags: ["Graph", "DFS", "Matrix"],
    examples: [
      {
        input: 'grid = [["1","1","0"],["0","1","0"],["0","0","1"]]',
        output: "3",
      },
    ],
    starterCode: starterCode({
      javascript: `function numIslands(grid) {\n}`,
      python: `def num_islands(grid):\n    pass`,
      c: `int numIslands(char** grid, int gridSize, int* gridColSize) {\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int numIslands(char[][] grid) {\n        return 0;\n    }\n}`,
    }),
  },
  {
    title: "Course Schedule",
    slug: "course-schedule",
    difficulty: "MEDIUM" as const,
    description:
      "There are numCourses labeled 0..numCourses-1 and prerequisites [a,b] meaning take b before a. Return true if you can finish all courses.",
    tags: ["Graph", "Topological Sort"],
    examples: [{ input: "numCourses = 2, prerequisites = [[1,0]]", output: "true" }],
    starterCode: starterCode({
      javascript: `function canFinish(numCourses, prerequisites) {\n}`,
      python: `def can_finish(num_courses, prerequisites):\n    pass`,
      c: `bool canFinish(int numCourses, int** prerequisites, int prerequisitesSize, int* prerequisitesColSize) {\n    return false;\n}`,
      cpp: `class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        return false;\n    }\n}`,
    }),
  },
  {
    title: "Merge Sorted Arrays",
    slug: "merge-sorted-arrays",
    difficulty: "EASY" as const,
    description:
      "You are given two sorted integer arrays nums1 and nums2. Merge them into a single sorted array and return it.",
    tags: ["Array", "Two Pointers"],
    examples: [{ input: "nums1 = [1,3,5], nums2 = [2,4,6]", output: "[1,2,3,4,5,6]" }],
    starterCode: starterCode({
      javascript: `function merge(nums1, nums2) {\n}`,
      python: `def merge(nums1, nums2):\n    pass`,
      c: `int* mergeArrays(int* a, int aSize, int* b, int bSize, int* returnSize) {\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> merge(vector<int>& nums1, vector<int>& nums2) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] merge(int[] nums1, int[] nums2) {\n        return new int[0];\n    }\n}`,
    }),
  },
  {
    title: "Climbing Stairs",
    slug: "climbing-stairs",
    difficulty: "EASY" as const,
    description:
      "You can climb 1 or 2 steps at a time. Given n steps, return how many distinct ways to reach the top.",
    tags: ["Dynamic Programming"],
    examples: [{ input: "n = 3", output: "3" }],
    starterCode: starterCode({
      javascript: `function climbStairs(n) {\n}`,
      python: `def climb_stairs(n):\n    pass`,
      c: `int climbStairs(int n) {\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int climbStairs(int n) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int climbStairs(int n) {\n        return 0;\n    }\n}`,
    }),
  },
  {
    title: "House Robber",
    slug: "house-robber",
    difficulty: "MEDIUM" as const,
    description:
      "Given non-negative integers representing money in each house, return the maximum you can rob without robbing two adjacent houses.",
    tags: ["Dynamic Programming", "Array"],
    examples: [{ input: "nums = [2,7,9,3,1]", output: "12" }],
    starterCode: starterCode({
      javascript: `function rob(nums) {\n}`,
      python: `def rob(nums):\n    pass`,
      c: `int rob(int* nums, int numsSize) {\n    return 0;\n}`,
      cpp: `class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int rob(int[] nums) {\n        return 0;\n    }\n}`,
    }),
  },
  {
    title: "Coin Change",
    slug: "coin-change",
    difficulty: "MEDIUM" as const,
    description:
      "You are given coins of different denominations and an amount. Return the fewest coins needed to make up that amount, or -1 if impossible.",
    tags: ["Dynamic Programming"],
    examples: [{ input: "coins = [1,2,5], amount = 11", output: "3" }],
    starterCode: starterCode({
      javascript: `function coinChange(coins, amount) {\n}`,
      python: `def coin_change(coins, amount):\n    pass`,
      c: `int coinChange(int* coins, int coinsSize, int amount) {\n    return -1;\n}`,
      cpp: `class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        return -1;\n    }\n};`,
      java: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        return -1;\n    }\n}`,
    }),
  },
  {
    title: "Daily Temperatures",
    slug: "daily-temperatures",
    difficulty: "MEDIUM" as const,
    description:
      "Given daily temperatures, return an array answer where answer[i] is the number of days until a warmer temperature after day i (0 if none).",
    tags: ["Array", "Stack", "Monotonic Stack"],
    examples: [
      { input: "temperatures = [73,74,75,71,69,72,76,73]", output: "[1,1,4,2,1,1,0,0]" },
    ],
    starterCode: starterCode({
      javascript: `function dailyTemperatures(temperatures) {\n}`,
      python: `def daily_temperatures(temperatures):\n    pass`,
      c: `int* dailyTemperatures(int* temperatures, int temperaturesSize, int* returnSize) {\n    return NULL;\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temperatures) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        return new int[0];\n    }\n}`,
    }),
  },
]

async function main() {
  for (const p of problems) {
    await prisma.problem.upsert({
      where: { slug: p.slug },
      create: { ...p, isPublished: true },
      update: {
        title: p.title,
        difficulty: p.difficulty,
        description: p.description,
        tags: p.tags,
        examples: p.examples,
        starterCode: p.starterCode,
        isPublished: true,
      },
    })
  }

  console.log(`✅ Seeded ${problems.length} problems`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
