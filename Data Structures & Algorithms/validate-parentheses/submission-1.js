class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        const mapper = {
            ")": "(",
            "}": "{",
            "]" : "[",
        }

        const openers = new Set(Object.values(mapper));

        const stack = [];
        for (const c of s) {
            if (openers.has(c)) {
                stack.push(c);
            } else if (mapper[c] === stack[stack.length -1]) {
                stack.pop();
            }
        }

        return stack.length === 0;
    }
}
