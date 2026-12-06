class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        // we want to compare mapper[c] with the last item on stack!!!
        const mapper = {
            ")": "(",
            "}": "{",
            "]" : "[",
        }

        const stack = [];
        for (const c of s) {
            if (mapper[c] !== undefined) {
                if (stack.length > 0 && mapper[c] === stack[stack.length -1]) {
                    stack.pop(); //valid closure
                } else {
                    return false;
                }
            } else {
                stack.push(c);
            }
        }

        return stack.length === 0;
    }
}
