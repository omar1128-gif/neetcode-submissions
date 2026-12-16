class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        if (!height.length) return 0;

        let left = 0,
            right = height.length - 1;
        let leftMax = height[left],
            rightMax = height[right];
        let trappedWater = 0;

        while (left < right) {
            if (leftMax < rightMax) {
                left++;

                if (height[left] >= leftMax) leftMax = height[left];
                else trappedWater += leftMax - height[left];
            } else {
                right--;

                if (height[right] >= rightMax) rightMax = height[right];
                else trappedWater += rightMax - height[right];
            }
        }

        return trappedWater;
    }
}
