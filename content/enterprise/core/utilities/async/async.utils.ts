/* =====================================================================
   Async Utilities
   NICRG Enterprise Platform
===================================================================== */

export const AsyncUtils = {

  delay(milliseconds: number): Promise<void> {

    return new Promise(resolve =>
      setTimeout(resolve, milliseconds)
    );

  },

  async retry<T>(

    operation: () => Promise<T>,

    attempts = 3

  ): Promise<T> {

    let lastError: unknown;

    for (let i = 0; i < attempts; i++) {

      try {

        return await operation();

      } catch (error) {

        lastError = error;

      }

    }

    throw lastError;

  },

  timeout<T>(

    promise: Promise<T>,

    milliseconds: number

  ): Promise<T> {

    return Promise.race([

      promise,

      new Promise<T>((_, reject) =>

        setTimeout(

          () => reject(new Error("Operation timed out")),

          milliseconds

        )

      )

    ]);

  }

} as const;