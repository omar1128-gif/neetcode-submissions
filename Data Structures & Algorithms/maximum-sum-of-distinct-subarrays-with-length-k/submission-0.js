class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    maximumSubarraySum(nums, k) {
        let maxSum = -Infinity;
        let start = 0;
        let currSum = 0;
        let state = new Map();

        for (let end = 0; end < nums.length; end++) {
            currSum += nums[end];
            state.set(nums[end], (state.get(nums[end]) || 0) + 1);

            if (end - start + 1 === k) {
                if (state.size === k) {
                    maxSum = Math.max(maxSum, currSum);
                }

                const leftVal = nums[start];
                currSum -= leftVal;
                state.set(leftVal, state.get(leftVal) - 1);
                if (state.get(leftVal) === 0) state.delete(leftVal);

                start++;
            }
        }

        return maxSum === -Infinity ? 0 : maxSum;
    }
}
