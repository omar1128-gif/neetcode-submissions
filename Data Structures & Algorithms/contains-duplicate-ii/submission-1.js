class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
        const state = new Set();
        let start = 0;

        for (let end = 0; end < nums.length; end++) {
            if (end - start > k) {
                state.delete(nums[start]);
                start++;
            }

            if (state.has(nums[end])) return true;

            state.add(nums[end]);
        }

        return false;
    }
}
