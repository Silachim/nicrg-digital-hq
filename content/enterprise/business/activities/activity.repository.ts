/* =====================================================================
   Activity Repository

   Storage-agnostic repository contract.
===================================================================== */

import type { Activity } from "./activity.model";

export interface ActivityRepository {

  findById(

    id: string

  ): Promise<Activity | null>;

  findAll(): Promise<Activity[]>;

  create(

    activity: Activity

  ): Promise<Activity>;

  update(

    activity: Activity

  ): Promise<Activity>;

  delete(

    id: string

  ): Promise<void>;

}