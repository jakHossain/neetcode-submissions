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


    isSameTree(p,q) {
        const searchStack = [[p,q]];
        while (searchStack.length > 0) {
            const [a, b] = searchStack.pop();

            if (!a && !b) continue;
            if (a && b && a.val === b.val) {
                searchStack.push([a.left, b.left]);
                searchStack.push([a.right, b.right]);
            } else {
                return false;
            }
        }
        return true;
    }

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

            if (curr.val == subRoot.val && this.isSameTree(curr, subRoot)){
                return true;
            }

            stack.push(curr.left);
            stack.push(curr.right);
        }

        return false;
    }
}
