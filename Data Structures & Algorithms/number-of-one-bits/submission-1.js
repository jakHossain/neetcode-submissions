class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number}
     */
    hammingWeight(n) {
        let count = 0;
        while (n !== 0) {
            if (n & 1 === 1) {
                // masking & against 1 mask ()...000001) counts if right most bit is a 1
                count++;
            } 
            n >>= 1; //shift one bit to the right at a time
        }

        return count;

    }
}
