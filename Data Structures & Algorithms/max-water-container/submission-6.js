class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {

        let l = 0;
        let r = heights.length -1;

        let maxStor = 0;

        while (l < r) {
            const width = r - l;
            const height = Math.min(heights[l], heights[r]);
            maxStor = Math.max(width*height, maxStor);

            if (heights[l] > heights[r]) {
                r--;
            } else {
                l++;
            }
        }

        return maxStor;

    }
}
