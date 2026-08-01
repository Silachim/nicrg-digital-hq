/* =====================================================================
   Enterprise Base Types
   NICRG Enterprise Platform

   Description:
   Primitive TypeScript aliases shared across every enterprise domain.
   These types intentionally contain NO business models, interfaces,
   or complex objects.
===================================================================== */

/* =====================================================================
   Identifiers
===================================================================== */

export type UUID = string;

export type Identifier = string;

export type Code = string;

export type Slug = string;

/* =====================================================================
   Date & Time
===================================================================== */

export type ISODate = string;

export type ISODateTime = string;

export type Timestamp = string;

export type TimeZone = string;

export type Locale = string;

/* =====================================================================
   Contact
===================================================================== */

export type EmailAddress = string;

export type PhoneNumber = string;

export type Url = string;

/* =====================================================================
   Geography
===================================================================== */

export type Latitude = number;

export type Longitude = number;

export type CoordinatePair = readonly [Latitude, Longitude];

/* =====================================================================
   Financial
===================================================================== */

export type CurrencyCode = string;

export type Amount = number;

export type Percentage = number;

export type ExchangeRate = number;

/* =====================================================================
   Measurement
===================================================================== */

export type Quantity = number;

export type Distance = number;

export type Area = number;

export type Volume = number;

export type Weight = number;

export type Duration = number;

/* =====================================================================
   Media
===================================================================== */

export type FileName = string;

export type FilePath = string;

export type MimeType = string;

export type FileExtension = string;

export type FileSize = number;

/* =====================================================================
   Security
===================================================================== */

export type PasswordHash = string;

export type AccessToken = string;

export type RefreshToken = string;

export type SessionId = string;

/* =====================================================================
   Colors & Branding
===================================================================== */

export type HexColor = string;

export type RGBColor = string;

/* =====================================================================
   Generic Primitive Collections
===================================================================== */

export type StringMap = Record<string, string>;

export type NumberMap = Record<string, number>;

export type BooleanMap = Record<string, boolean>;

export type UnknownMap = Record<string, unknown>;

export type Primitive =
  | string
  | number
  | boolean
  | bigint
  | symbol
  | null
  | undefined;

export type PrimitiveArray = Primitive[];

/* =====================================================================
   Generic Helpers
===================================================================== */

export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type Maybe<T> = T | null | undefined;

export type Dictionary<T> = Record<string, T>;

export type KeyValuePair<K = string, V = unknown> = {

  key: K;

  value: V;

};

export type ReadonlyDictionary<T> = Readonly<Record<string, T>>;

export type AsyncResult<T> = Promise<T>;

export type Constructor<T = unknown> = new (...args: any[]) => T;

/* =====================================================================
   Generic Entity References
===================================================================== */

export type EntityId = UUID;

export type ParentId = UUID;

export type OwnerId = UUID;

export type UserId = UUID;

export type RoleId = UUID;

export type DepartmentId = UUID;

export type ProgrammeId = UUID;

export type ProjectId = UUID;

export type GrantId = UUID;

export type IndicatorId = UUID;

export type EvidenceId = UUID;

export type DocumentId = UUID;

/* =====================================================================
   End of File
===================================================================== */