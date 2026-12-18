class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freq = new Map();
        for (let n of nums) {
            if (freq.has(n)) {
                freq.set(n, freq.get(n)+1);
            } else {
                freq.set(n, 1);
            }
        }

        const buckets = Array.from({length: nums.length +1}, () => []);

        for (const [num, count] of freq) {
            buckets[count].push(num);
        }

        let results = [];
        let currBucket = [];
        while (results.length < k) {
            while (currBucket.length === 0) {
                currBucket = buckets.pop();
            }
            results.push(currBucket.pop());
        }

        return results;

    }
}
