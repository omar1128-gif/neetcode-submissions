class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        let count = new Array(3).fill(0);

        for (let i = 0; i < nums.length; i++) {
            count[nums[i]]++;
        }

        let index = 0;
        for (let i = 0; i < 3; i++) {
            while (count[i] > 0) {
                nums[index] = i;
                count[i]--;
                index++;
            }
        }
    }
}
