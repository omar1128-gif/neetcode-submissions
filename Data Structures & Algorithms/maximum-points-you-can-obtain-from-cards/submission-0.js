class Solution {
    /**
     * @param {number[]} cardPoints
     * @param {number} k
     * @return {number}
     */
    maxScore(cardPoints, k) {
        const total = cardPoints.reduce((sum, card) => sum + card, 0);

        if (cardPoints.length === k) return total;

        let start = 0;
        let maxPoints = 0;
        let state = 0;

        for (let end = 0; end < cardPoints.length; end++) {
            state += cardPoints[end];

            if (end - start + 1 === cardPoints.length - k) {
                maxPoints = Math.max(maxPoints, total - state);
                state -= cardPoints[start];
                start++;
            }
        }

        return maxPoints;
    }
}
