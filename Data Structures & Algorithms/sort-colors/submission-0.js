class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        let insertPos = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 0) {
                [nums[i], nums[insertPos]] = [nums[insertPos], nums[i]];
                insertPos++;
            }
        }

        for (let i = insertPos; i < nums.length; i++) {
            if (nums[i] === 1) {
                [nums[i], nums[insertPos]] = [nums[insertPos], nums[i]];
                insertPos++;
            }
        }
    }
}
