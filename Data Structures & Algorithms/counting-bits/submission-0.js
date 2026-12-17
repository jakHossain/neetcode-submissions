class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n) {
        let counts = [];
        for (let i = 0; i <= n; i++) {
            let count = 0;
            let toCountOnes = i;
            while (toCountOnes !== 0) {
                //count+ if LSB is a 1 (maksing agains 000001)
                if (toCountOnes & 1 === 1) {
                    count++;
                }

                toCountOnes >>= 1; //sight one bit to the right
            }
            counts.push(count);
        }

        return counts;
    }
}
