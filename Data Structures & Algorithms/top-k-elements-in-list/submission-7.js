class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // count occurences
        const topKMap = {};
        for (const n of nums) {
            topKMap[n] = topKMap[n] !== undefined ? topKMap[n] +1 : 1;
        }

        //find largest freq overall
        const freqMap = {}
        let largestFreq = -Infinity;
        for (let [n, freq] of Object.entries(topKMap)) {
            if (largestFreq < freq) {
                largestFreq = freq;
            }
            if (freqMap[freq]) {
                freqMap[freq].push(+n); //push to array to handle nums with same freq
            } else {
                freqMap[freq] = [+n];
            }
        }

        //find the 1st, 2nd, ...,kth largest results
        const results =[];
        while (results.length < k && largestFreq > 0) {
            if (freqMap[largestFreq]) {
                results.push(...freqMap[largestFreq]); //spread diff nums with same freq
            }
            largestFreq--;
        }

        return results.slice(0,k);


    }
}
