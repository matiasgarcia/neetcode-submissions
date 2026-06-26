/*
class ListNode {
    public val: number;
    public next: ListNode | null;

    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}
*/

class Solution {
    reverseList(head: ListNode | null): ListNode {
        if(!head) return null;
        let newHead = new ListNode(head.val, null);
        console.log(head.val);
        let next = head.next;

        while(next != null) {
            console.log(next.val);
            newHead = new ListNode(next.val, newHead);
            next = next.next;
        }

        return newHead;
    }
}
