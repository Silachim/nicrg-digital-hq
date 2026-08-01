/* =====================================================================
   Enterprise Base Analytics
===================================================================== */

export abstract class BaseAnalytics<T> {

    percentage(

        numerator: number,

        denominator: number

    ): number {

        if (denominator <= 0) {

            return 0;

        }

        return (

            numerator /

            denominator

        ) * 100;

    }

    average(

        values: number[]

    ): number {

        if (

            values.length === 0

        ) {

            return 0;

        }

        return (

            values.reduce(

                (a, b) => a + b,

                0

            )

            /

            values.length

        );

    }

}