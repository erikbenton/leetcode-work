// https://leetcode.com/problems/merge-two-sorted-lists/

//  Definition for singly-linked list.
class ListNode {
  val: number
  next: ListNode | null
  constructor(val?: number, next?: ListNode | null) {
    this.val = (val === undefined ? 0 : val)
    this.next = (next === undefined ? null : next)
  }
}

function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  // handle nulls
  if (list1 === null && list2 === null) return null;
  if (list1 === null) return list2;
  if (list2 === null) return list1;

  // initialize root
  const root = new ListNode(undefined, null);
  let currentNode = root;
  let cursor1: ListNode | null = list1;
  let cursor2: ListNode | null = list2;

  while (cursor1 !== null && cursor2 !== null) {
    if (cursor1.val < cursor2.val) {
      currentNode.next = new ListNode(cursor1.val, cursor1.next);
      cursor1 = cursor1.next;
    } else {
      currentNode.next = new ListNode(cursor2.val, cursor2.next);
      cursor2 = cursor2.next;
    }

    currentNode = currentNode.next;
  }

  if (cursor1 === null) {
    currentNode.next = new ListNode(cursor2!.val, cursor2!.next);
    cursor2 = null;
  } else if (cursor2 === null) {
    currentNode.next = new ListNode(cursor1.val, cursor1.next);
    cursor1 = null;
  }

  // need to return root.next
  // for start of the "real" list
  return root.next;
};