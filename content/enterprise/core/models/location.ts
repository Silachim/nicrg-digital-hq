/* =====================================================================
   Enterprise Location Model (ELM)
   NICRG Enterprise Platform
===================================================================== */

import * as T from "../types";

/* =====================================================================
   Geographic Coordinate
===================================================================== */

export interface GeographicCoordinate {

  latitude: T.Latitude;

  longitude: T.Longitude;

  elevation?: number;

  accuracy?: number;

}

/* =====================================================================
   Postal Address
===================================================================== */

export interface PostalAddress {

  addressLine1: string;

  addressLine2?: string;

  city: string;

  stateProvince?: string;

  postalCode?: string;

  country: string;

}

/* =====================================================================
   Administrative Hierarchy
===================================================================== */

export interface AdministrativeHierarchy {

  continent?: string;

  region?: string;

  country: string;

  stateProvince?: string;

  county?: string;

  district?: string;

  localGovernment?: string;

  ward?: string;

  community?: string;

}

/* =====================================================================
   Contact Information
===================================================================== */

export interface ContactInformation {

  contactPerson?: string;

  organization?: string;

  email?: T.EmailAddress;

  phone?: T.PhoneNumber;

  website?: T.Url;

}

/* =====================================================================
   Geofence
===================================================================== */

export interface Geofence {

  enabled: boolean;

  radiusMeters?: number;

  polygonCoordinates?: GeographicCoordinate[];

}

/* =====================================================================
   Time Zone
===================================================================== */

export interface TimeZoneInformation {

  timezone: T.TimeZone;

  locale?: T.Locale;

}

/* =====================================================================
   Mapping Information
===================================================================== */

export interface MappingInformation {

  googleMapsUrl?: T.Url;

  openStreetMapUrl?: T.Url;

  what3words?: string;

  plusCode?: string;

}

/* =====================================================================
   Enterprise Location
===================================================================== */

export interface Location {

  id?: T.Identifier;

  code?: T.Code;

  title?: string;

  coordinate?: GeographicCoordinate;

  address?: PostalAddress;

  administrativeHierarchy?: AdministrativeHierarchy;

  contact?: ContactInformation;

  geofence?: Geofence;

  timezone?: TimeZoneInformation;

  mapping?: MappingInformation;

  tags?: string[];

  metadata?: Record<string, unknown>;

}