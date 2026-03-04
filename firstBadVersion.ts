// https://leetcode.com/problems/first-bad-version/

/**
 * The knows API is defined in the parent class Relation.
 * isBadVersion(version: number): boolean {
 *     ...
 * };
 */

var solution = function (isBadVersion: any) {

  return function (n: number): number {
    return binarySearchBadV(0, n);
  };

  function binarySearchBadV(left: number, right: number): number {
    const mid = Math.floor((right - left) / 2) + left;
    const isBad: boolean = isBadVersion(mid);
    const diff = right - mid;

    if (diff < 2) {
      return isBad ? mid : mid + 1;
    }

    return isBad ? binarySearchBadV(left, mid) : binarySearchBadV(mid, right);
  }
};