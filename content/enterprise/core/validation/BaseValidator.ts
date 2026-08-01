/* =====================================================================
   Enterprise Base Validator
===================================================================== */

export abstract class BaseValidator<T> {

    abstract validate(

        entity: T

    ): string[];

    protected required(

        value: unknown,

        field: string

    ): string | null {

        if (

            value === undefined ||

            value === null ||

            String(value).trim() === ""

        ) {

            return `${field} is required.`;

        }

        return null;

    }

}