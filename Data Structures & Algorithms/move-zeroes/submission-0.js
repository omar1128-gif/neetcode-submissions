class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    moveZeroes(nums) {
        let write = 0;

        for (let read = 0; read < nums.length; read++) {
            if (nums[read] !== 0) {
                if (write !== read) {
                    [nums[read], nums[write]] = [nums[write], nums[read]];
                }
                write++;
            }
        }
    }
}
