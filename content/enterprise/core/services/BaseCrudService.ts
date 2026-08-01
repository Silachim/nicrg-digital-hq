/* =====================================================================
   Enterprise Base CRUD Service
===================================================================== */

export abstract class BaseCrudService<T> {

    create(

        entity: T

    ): T {

        return entity;

    }

    update(

        entity: T

    ): T {

        return entity;

    }

    delete(

        entity: T

    ): T {

        return entity;

    }

}