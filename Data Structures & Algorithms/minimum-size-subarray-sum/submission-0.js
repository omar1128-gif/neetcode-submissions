class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     */
    minSubArrayLen(target, nums) {
        let start = 0;
        let currSum = 0;
        let minLen = Infinity;

        for (let end = 0; end < nums.length; end++) {
            currSum += nums[end];

            while (currSum >= target) {
                minLen = Math.min(minLen, end - start + 1);

                currSum -= nums[start];
                start++;
            }
        }

        return minLen === Infinity ? 0 : minLen;
    }
}
