/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        if (subRoot === null) return true; //empty is technically always subtree
        if (!root) return false; //has subroot, not root, not same

        //find potential matching root
        const stack = [root];
        let matchingRoot = null;
        while (stack.length > 0) {
            const curr = stack.pop();
            if (!curr) continue;

            if (curr.val == subRoot.val){
                matchingRoot = curr;
                break;
            }

            stack.push(curr.left);
            stack.push(curr.right);
        }

        console.log(matchingRoot);

        // pair up expected matches
        const searchStack = [[matchingRoot, subRoot]];
        while (searchStack.length > 0) {
            const [r, s] = searchStack.pop();
            if (!r && !s) {
                continue;
            }

            if (r && s && r.val == s.val) {
                searchStack.push([r.left, s.left]);
                searchStack.push([r.right, s.right]);
            } else {
                // one is null and the other not - or not equal val
                return false;
            }
        }
        return true;
    }
}
