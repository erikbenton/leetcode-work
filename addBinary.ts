// https://leetcode.com/problems/add-binary/

function addBinary(a: string, b: string): string {
  let cursor = 0;
  let carryOne = false;
  let res: string[] = [];

  while (cursor < a.length || cursor < b.length) {
    let newDigit;
    const digitA = cursor < a.length ? a[a.length - 1 - cursor] : '0';
    const digitB = cursor < b.length ? b[b.length - 1 - cursor] : '0';

    if (digitA === '1' && digitB === '1') {
      if (carryOne) {
        newDigit = '1';
      } else {
        newDigit = '0'
      }
      carryOne = true;
    } else if (digitA === '0' && digitB === '0') {
      if (carryOne) {
        newDigit = '1';
      } else {
        newDigit = '0';
      }
      carryOne = false;
    } else {
      if (carryOne) {
        newDigit = '0';
        carryOne = true;
      } else {
        newDigit = '1';
        carryOne = false;
      }
    }

    res.push(newDigit);
    cursor++;
  }

  if (carryOne) {
    res.push('1');
  }

  return res.reverse().join('');
};

console.log(addBinary('11', '1'));

