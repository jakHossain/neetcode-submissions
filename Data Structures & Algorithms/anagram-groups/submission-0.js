class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        function isAnagram(a, b) {
            if (a.length != b.length) {
                return false;
            }

            const aCharMap = {};
            for (const l of a.split("")){
                if (aCharMap[l] != undefined){
                    aCharMap[l]++;
                } else {
                    aCharMap[l] = 1;
                }
            }

            for (const l of b.split("")){
                if (aCharMap[l] === undefined) {
                    return false;
                }

                aCharMap[l]--;
                if (aCharMap[l] <= 0) {
                    delete aCharMap[l];
                }
            }

            return true;
        }

    
    const results = [];

    for (const str of strs) {
        let found = false;
        for (const [i,anagramGroup] of results.entries()) {
            if (isAnagram(str, anagramGroup[0])) {
                anagramGroup.push(str);
                found = true;
                break;
            }
        }
        if (found) continue;
        // bootstrap anagram groups in results
        results.push([str]);
    }

    return results;
        
    }
}
