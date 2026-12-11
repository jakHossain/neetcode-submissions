class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const numMap = {};
        for (let n of nums) {
            numMap[n] = 1;
        }

        let longestSeq = -Infinity;
        let currLen = 0;
        let lastKey = null;
        for (const key in numMap) {
            console.log(key)
            if (lastKey === null || +lastKey === (+key - 1)) {
                currLen++;
            } else{
                longestSeq = Math.max(longestSeq, currLen);
                currLen = 1;
            }
            lastKey = key;
        }


        return Math.max(longestSeq, currLen);
    }
}
