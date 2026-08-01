/* =====================================================================
   Relationship Types
===================================================================== */

export type RelationshipDirection=

| "OneToOne"

| "OneToMany"

| "ManyToOne"

| "ManyToMany";

export type RelationshipType=

| "Owns"

| "Contains"

| "DependsOn"

| "AssignedTo"

| "ReportsTo"

| "Funds"

| "Supports"

| "Measures"

| "RelatedTo";