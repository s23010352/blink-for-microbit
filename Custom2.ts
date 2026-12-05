
/**
 * use this file to define custom functions and blocks
 * read more at https://makecode.microbit.org/blocks/custom
 */

enum MyEnum {
     //% block="one"
      One,
      //% block="two"
      Two
}

 /**
  * custom blocks
  */
  //%weight=100 color=#87ceeb icon="?"
namespace secret {
    /**
    * TODO: describe your function here
    * @param n describe parameter here, eg: 5
    * @param s describe parameter here, eg: "Hello"
    * @param e describe parameter here
    */
    //% block="do stuff with $n and $s and $e "
    export function doStuff(n: number, s: string, e: MyEnum): void {
        // Add code here
    }

    /**
    * TODO: describe your function here
    * @param value describe value here, eg: 5
    */
    //% block="compute fib with $value"
    export function fib(value: number): number {
        return value <= 1 ? value : fib(value - 1) + fib(value - 2);
    }
}    