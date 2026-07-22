// AUTO-GENERATED - do not hand-edit.
// Produced by running `npm run db:generate-schema` inside the rarebooks (Electron) repo
// (scripts/generatePostgresSchema.ts) and copying the output here. Regenerate and re-copy
// whenever schemas/app/*.json or custom/schemas/*.json change.

export const SCHEMA_SQL = `
-- Generated from 74 fyo schemas (22 child tables) -- do not hand-edit, regenerate instead

create table if not exists "Misc" (
  "name" text not null,
  "openCount" integer,
  "useFullWidth" boolean,
  primary key ("name")
);

create table if not exists "SetupWizard" (
  "name" text not null,
  "logo" text,
  "companyName" text not null,
  "fullname" text not null,
  "email" text not null,
  "country" text not null,
  "currency" text not null,
  "bankName" text not null,
  "chartOfAccounts" text not null,
  "fiscalYearStart" date not null,
  "fiscalYearEnd" date not null,
  "completed" boolean,
  primary key ("name")
);

create table if not exists "GetStarted" (
  "name" text not null,
  "onboardingComplete" boolean,
  "companySetup" boolean,
  "systemSetup" boolean,
  "printSetup" boolean,
  "salesItemCreated" boolean,
  "purchaseItemCreated" boolean,
  "customerCreated" boolean,
  "supplierCreated" boolean,
  "invoiceCreated" boolean,
  "billCreated" boolean,
  "chartOfAccountsReviewed" boolean,
  "openingBalanceChecked" boolean,
  "taxesAdded" boolean,
  primary key ("name")
);

create table if not exists "PrintTemplate" (
  "name" text not null,
  "type" text not null,
  "template" text not null,
  "height" double precision,
  "width" double precision,
  "isCustom" boolean,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "Color" (
  "name" text not null,
  "hexvalue" text not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "Currency" (
  "name" text not null,
  "fraction" text,
  "fractionUnits" integer,
  "smallestValue" numeric(21,9),
  "symbol" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "Defaults" (
  "name" text not null,
  "salesPaymentAccount" text,
  "purchasePaymentAccount" text,
  "shipmentLocation" text,
  "purchaseReceiptLocation" text,
  "salesInvoiceNumberSeries" text,
  "purchaseInvoiceNumberSeries" text,
  "journalEntryNumberSeries" text,
  "paymentNumberSeries" text,
  "stockMovementNumberSeries" text,
  "shipmentNumberSeries" text,
  "purchaseReceiptNumberSeries" text,
  "salesQuoteNumberSeries" text,
  "salesInvoiceTerms" text,
  "purchaseInvoiceTerms" text,
  "shipmentTerms" text,
  "purchaseReceiptTerms" text,
  "salesQuotePrintTemplate" text,
  "salesInvoicePrintTemplate" text,
  "purchaseInvoicePrintTemplate" text,
  "journalEntryPrintTemplate" text,
  "paymentPrintTemplate" text,
  "shipmentPrintTemplate" text,
  "purchaseReceiptPrintTemplate" text,
  "stockMovementPrintTemplate" text,
  "posPrintTemplate" text,
  "posCustomer" text,
  "saveButtonColour" text,
  "cancelButtonColour" text,
  "submitButtonColour" text,
  "heldButtonColour" text,
  "returnButtonColour" text,
  "payButtonColour" text,
  "payAndPrintButtonColour" text,
  primary key ("name")
);

create table if not exists "NumberSeries" (
  "name" text not null,
  "start" integer not null,
  "padZeros" integer not null,
  "referenceType" text not null,
  "current" integer not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "PrintSettings" (
  "name" text not null,
  "logo" text,
  "companyName" text,
  "email" text,
  "phone" text,
  "address" text,
  "color" text,
  "font" text,
  "displayLogo" boolean,
  "amountInWords" boolean,
  "displayTime" boolean,
  "displayDescription" boolean,
  "displaytermsandconditions" boolean,
  "posPrintWidth" double precision,
  "termsAndConditions" text,
  primary key ("name")
);

create table if not exists "Account" (
  "name" text not null,
  "rootType" text not null,
  "parentAccount" text,
  "accountType" text,
  "isGroup" boolean,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "lft" integer not null,
  "rgt" integer not null,
  primary key ("name")
);

create table if not exists "AccountingSettings" (
  "name" text not null,
  "fullname" text not null,
  "companyName" text not null,
  "bankName" text not null,
  "country" text not null,
  "email" text not null,
  "writeOffAccount" text,
  "roundOffAccount" text,
  "discountAccount" text,
  "enableDiscounting" boolean,
  "enableInventory" boolean,
  "enablePriceList" boolean,
  "enableInvoiceReturns" boolean,
  "enableFormCustomization" boolean,
  "enableERPNextSync" boolean,
  "enableLead" boolean,
  "enablePricingRule" boolean,
  "enableItemEnquiry" boolean,
  "enableLoyaltyProgram" boolean,
  "enableCouponCode" boolean,
  "enableitemGroup" boolean,
  "enablePointOfSaleWithOutInventory" boolean,
  "enablePartialPayment" boolean,
  "fiscalYearStart" date not null,
  "fiscalYearEnd" date not null,
  "setupComplete" boolean,
  primary key ("name")
);

create table if not exists "AccountingLedgerEntry" (
  "name" text not null,
  "date" timestamptz,
  "party" text,
  "account" text not null,
  "debit" numeric(21,9),
  "credit" numeric(21,9),
  "referenceType" text,
  "referenceName" text,
  "reverted" boolean,
  "reverts" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "Party" (
  "image" text,
  "name" text not null,
  "role" text not null,
  "email" text,
  "phone" text,
  "address" text,
  "birthDate" date,
  "defaultAccount" text,
  "currency" text,
  "fromLead" text,
  "loyaltyProgram" text,
  "loyaltyPoints" integer,
  "taxId" text,
  "amountSpent" numeric(21,9),
  "lastPurchaseOn" date,
  "outstandingAmount" numeric(21,9),
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "Lead" (
  "name" text not null,
  "status" text not null,
  "email" text,
  "mobile" text,
  "address" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "Address" (
  "name" text not null,
  "addressLine1" text not null,
  "addressLine2" text,
  "city" text not null,
  "country" text not null,
  "state" text,
  "postalCode" text,
  "emailAddress" text,
  "phone" text,
  "fax" text,
  "addressDisplay" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "ItemGroup" (
  "image" text,
  "name" text not null,
  "tax" text,
  "hsnCode" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "Item" (
  "image" text,
  "name" text not null,
  "itemCode" text,
  "itemGroup" text,
  "for" text not null,
  "itemType" text,
  "unit" text,
  "rate" numeric(21,9),
  "description" text,
  "incomeAccount" text not null,
  "expenseAccount" text not null,
  "tax" text,
  "hsnCode" text,
  "barcode" text,
  "trackItem" boolean,
  "hasBatch" boolean,
  "hasSerialNumber" boolean,
  "restockQuantity" double precision,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "UOM" (
  "name" text not null,
  "isWhole" boolean,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "UOMConversionItem" (
  "name" text not null,
  "uom" text not null,
  "conversionFactor" double precision not null,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "UOMConversionItem_parent_idx" on "UOMConversionItem" ("parent");

create table if not exists "LoyaltyProgram" (
  "name" text not null,
  "fromDate" date not null,
  "toDate" date not null,
  "isEnabled" boolean not null,
  "conversionFactor" double precision not null,
  "expiryDuration" integer not null,
  "expenseAccount" text not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "LoyaltyPointEntry" (
  "name" text not null,
  "loyaltyProgram" text not null,
  "loyaltyProgramTier" text,
  "customer" text not null,
  "invoice" text not null,
  "loyaltyPoints" integer,
  "purchaseAmount" numeric(21,9) not null,
  "expiryDate" date,
  "postingDate" date,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "CollectionRulesItems" (
  "name" text not null,
  "tierName" text,
  "collectionFactor" double precision,
  "minimumTotalSpent" numeric(21,9),
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "CollectionRulesItems_parent_idx" on "CollectionRulesItems" ("parent");

create table if not exists "Payment" (
  "name" text not null,
  "numberSeries" text not null,
  "party" text not null,
  "date" timestamptz not null,
  "paymentType" text not null,
  "account" text not null,
  "paymentAccount" text not null,
  "paymentMethod" text not null,
  "clearanceDate" date,
  "referenceId" text,
  "referenceDate" date,
  "amount" numeric(21,9) not null,
  "writeoff" numeric(21,9),
  "amountPaid" numeric(21,9),
  "attachment" text,
  "referenceType" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "PaymentMethod" (
  "name" text,
  "type" text not null,
  "account" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "PaymentFor" (
  "name" text not null,
  "referenceType" text not null,
  "referenceName" text not null,
  "amount" numeric(21,9) not null,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "PaymentFor_parent_idx" on "PaymentFor" ("parent");

create table if not exists "JournalEntry" (
  "name" text not null,
  "numberSeries" text not null,
  "entryType" text not null,
  "date" date not null,
  "referenceNumber" text,
  "referenceDate" date,
  "userRemark" text,
  "attachment" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "JournalEntryAccount" (
  "name" text not null,
  "account" text not null,
  "debit" numeric(21,9),
  "credit" numeric(21,9),
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "JournalEntryAccount_parent_idx" on "JournalEntryAccount" ("parent");

create table if not exists "ItemEnquiry" (
  "name" text not null,
  "item" text not null,
  "customer" text,
  "contact" text,
  "description" text,
  "similarProduct" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "CouponCode" (
  "name" text not null,
  "couponName" text not null,
  "isEnabled" boolean not null,
  "pricingRule" text not null,
  "minAmount" numeric(21,9),
  "maxAmount" numeric(21,9),
  "validFrom" date not null,
  "validTo" date not null,
  "maximumUse" integer not null,
  "used" integer not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "AppliedCouponCodes" (
  "name" text not null,
  "coupons" text,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "AppliedCouponCodes_parent_idx" on "AppliedCouponCodes" ("parent");

create table if not exists "PriceList" (
  "name" text not null,
  "isEnabled" boolean,
  "isSales" boolean,
  "isPurchase" boolean,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "PriceListItem" (
  "name" text not null,
  "item" text not null,
  "unit" text,
  "rate" numeric(21,9) not null,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "PriceListItem_parent_idx" on "PriceListItem" ("parent");

create table if not exists "PricingRule" (
  "name" text not null,
  "numberSeries" text not null,
  "isEnabled" boolean,
  "title" text not null,
  "discountType" text not null,
  "isCouponCodeBased" boolean,
  "priority" text not null,
  "priceDiscountType" text,
  "discountRate" numeric(21,9),
  "discountPercentage" double precision,
  "discountAmount" numeric(21,9),
  "freeItem" text,
  "freeItemQuantity" double precision,
  "freeItemUnit" text,
  "roundFreeItemQty" boolean,
  "roundingMethod" text not null,
  "isRecursive" boolean,
  "recurseEvery" double precision,
  "minQuantity" double precision,
  "maxQuantity" double precision,
  "minAmount" numeric(21,9),
  "maxAmount" numeric(21,9),
  "validFrom" date,
  "validTo" date,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "PricingRuleItem" (
  "name" text not null,
  "item" text not null,
  "unit" text,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "PricingRuleItem_parent_idx" on "PricingRuleItem" ("parent");

create table if not exists "PricingRuleDetail" (
  "name" text not null,
  "referenceName" text,
  "referenceItem" text,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "PricingRuleDetail_parent_idx" on "PricingRuleDetail" ("parent");

create table if not exists "Tax" (
  "name" text not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "TaxDetail" (
  "name" text not null,
  "account" text not null,
  "payment_account" text,
  "rate" double precision not null,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "TaxDetail_parent_idx" on "TaxDetail" ("parent");

create table if not exists "TaxSummary" (
  "name" text not null,
  "account" text not null,
  "from_account" text,
  "rate" double precision not null,
  "amount" numeric(21,9) not null,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "TaxSummary_parent_idx" on "TaxSummary" ("parent");

create table if not exists "InventorySettings" (
  "name" text not null,
  "defaultLocation" text,
  "stockInHand" text,
  "stockReceivedButNotBilled" text,
  "costOfGoodsSold" text,
  "enableBarcodes" boolean,
  "enableBatches" boolean,
  "enableSerialNumber" boolean,
  "enableUomConversions" boolean,
  "enablePointOfSale" boolean,
  primary key ("name")
);

create table if not exists "Location" (
  "name" text not null,
  "address" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "StockLedgerEntry" (
  "name" text not null,
  "date" timestamptz,
  "location" text,
  "batch" text,
  "serialNumber" text,
  "item" text,
  "rate" numeric(21,9),
  "quantity" double precision,
  "referenceType" text,
  "referenceName" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "StockMovement" (
  "name" text not null,
  "numberSeries" text not null,
  "movementType" text not null,
  "date" timestamptz not null,
  "amount" numeric(21,9),
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "StockMovementItem" (
  "name" text not null,
  "item" text not null,
  "fromLocation" text,
  "toLocation" text,
  "transferUnit" text,
  "transferQuantity" double precision not null,
  "unit" text,
  "batch" text,
  "serialNumber" text,
  "quantity" double precision not null,
  "unitConversionFactor" double precision not null,
  "rate" numeric(21,9) not null,
  "amount" numeric(21,9),
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "StockMovementItem_parent_idx" on "StockMovementItem" ("parent");

create table if not exists "Batch" (
  "name" text not null,
  "item" text,
  "expiryDate" date,
  "manufactureDate" date,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "SerialNumber" (
  "name" text not null,
  "item" text not null,
  "description" text,
  "status" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "CustomForm" (
  "name" text not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "CustomField" (
  "name" text not null,
  "label" text not null,
  "fieldname" text not null,
  "fieldtype" text not null,
  "isRequired" boolean,
  "default" text,
  "section" text,
  "tab" text,
  "options" text,
  "target" text,
  "references" text,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "CustomField_parent_idx" on "CustomField" ("parent");

create table if not exists "POSSettings" (
  "name" text not null,
  "inventory" text,
  "posProfile" text,
  "cashAccount" text not null,
  "writeOffAccount" text,
  "posUI" text not null,
  "isShiftOpen" boolean,
  "defaultAccount" text not null,
  "weightEnabledBarcode" boolean,
  "checkDigits" integer,
  "itemCodeDigits" integer,
  "itemWeightDigits" integer,
  "enableMobileNotifications" boolean,
  "messageChannel" text,
  "itemVisibility" text not null,
  "canChangeRate" boolean,
  "hideUnavailableItems" boolean,
  "canEditDiscount" boolean,
  "ignorePricingRule" boolean,
  primary key ("name")
);

create table if not exists "POSProfile" (
  "name" text,
  "posCustomer" text,
  "inventory" text not null,
  "posPrintTemplate" text,
  "posUI" text not null,
  "isShiftOpen" boolean,
  "itemVisibility" text not null,
  "canChangeRate" boolean,
  "hideUnavailableItems" boolean,
  "canEditDiscount" boolean,
  "ignorePricingRule" boolean,
  "saveButtonColour" text,
  "cancelButtonColour" text,
  "submitButtonColour" text,
  "heldButtonColour" text,
  "returnButtonColour" text,
  "payButtonColour" text,
  "payAndPrintButtonColour" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "POSOpeningShift" (
  "name" text not null,
  "openingDate" timestamptz,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "POSClosingShift" (
  "name" text not null,
  "closingDate" timestamptz,
  "openingShift" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "ERPNextSyncSettings" (
  "name" text not null,
  "deviceID" text,
  "baseURL" text,
  "authToken" text,
  "integrationAppVersion" text,
  "isEnabled" boolean,
  "dataSyncInterval" text,
  "syncDataFromServer" text,
  "registerInstance" text,
  "syncSettings" text,
  "syncDataToERPNext" text,
  "fetchFromERPNextQueue" text,
  "clearSyncedDocsFromErpNextSyncQueue" text,
  primary key ("name")
);

create table if not exists "ERPNextSyncQueue" (
  "name" text not null,
  "referenceType" text not null,
  "documentName" text not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "FetchFromERPNextQueue" (
  "name" text not null,
  "referenceType" text not null,
  "documentName" text not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "IntegrationErrorLog" (
  "name" text not null,
  "data" text,
  "error" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "Expense" (
  "name" text not null,
  "numberSeries" text,
  "date" date not null,
  "vendor" text,
  "expense_account" text not null,
  "payment_account" text not null,
  "amount" numeric(21,9) not null,
  "description" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "SalesInvoice" (
  "name" text not null,
  "numberSeries" text not null,
  "party" text not null,
  "account" text not null,
  "date" timestamptz not null,
  "priceList" text,
  "netTotal" numeric(21,9),
  "baseGrandTotal" numeric(21,9),
  "grandTotal" numeric(21,9),
  "setDiscountAmount" boolean,
  "discountAmount" numeric(21,9),
  "discountPercent" double precision,
  "entryCurrency" text,
  "currency" text,
  "exchangeRate" double precision,
  "discountAfterTax" boolean,
  "makeAutoPayment" boolean,
  "makeAutoStockTransfer" boolean,
  "outstandingAmount" numeric(21,9),
  "stockNotTransferred" double precision,
  "terms" text,
  "attachment" text,
  "isReturned" boolean,
  "isFullyReturned" boolean,
  "isSyncedWithErp" boolean,
  "backReference" text,
  "returnAgainst" text,
  "quote" text,
  "loyaltyProgram" text,
  "redeemLoyaltyPoints" boolean,
  "loyaltyPoints" integer,
  "isPOS" boolean,
  "isPricingRuleApplied" boolean,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "PurchaseInvoice" (
  "name" text not null,
  "numberSeries" text not null,
  "party" text not null,
  "account" text not null,
  "date" timestamptz not null,
  "priceList" text,
  "netTotal" numeric(21,9),
  "baseGrandTotal" numeric(21,9),
  "grandTotal" numeric(21,9),
  "setDiscountAmount" boolean,
  "discountAmount" numeric(21,9),
  "discountPercent" double precision,
  "entryCurrency" text,
  "currency" text,
  "exchangeRate" double precision,
  "discountAfterTax" boolean,
  "makeAutoPayment" boolean,
  "makeAutoStockTransfer" boolean,
  "outstandingAmount" numeric(21,9),
  "stockNotTransferred" double precision,
  "terms" text,
  "attachment" text,
  "isReturned" boolean,
  "isFullyReturned" boolean,
  "isSyncedWithErp" boolean,
  "backReference" text,
  "returnAgainst" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "SalesQuote" (
  "name" text not null,
  "numberSeries" text not null,
  "party" text not null,
  "date" timestamptz not null,
  "priceList" text,
  "netTotal" numeric(21,9),
  "baseGrandTotal" numeric(21,9),
  "grandTotal" numeric(21,9),
  "setDiscountAmount" boolean,
  "discountAmount" numeric(21,9),
  "discountPercent" double precision,
  "entryCurrency" text,
  "currency" text,
  "exchangeRate" double precision,
  "discountAfterTax" boolean,
  "makeAutoPayment" boolean,
  "outstandingAmount" numeric(21,9),
  "terms" text,
  "attachment" text,
  "isFullyReturned" boolean,
  "isSyncedWithErp" boolean,
  "referenceType" text not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "SalesInvoiceItem" (
  "name" text not null,
  "item" text not null,
  "itemCode" text,
  "description" text,
  "rate" numeric(21,9) not null,
  "transferUnit" text,
  "transferQuantity" double precision not null,
  "qty" double precision,
  "unit" text,
  "batch" text,
  "quantity" double precision not null,
  "unitConversionFactor" double precision not null,
  "account" text not null,
  "tax" text,
  "amount" numeric(21,9),
  "setItemDiscountAmount" boolean,
  "itemDiscountAmount" numeric(21,9),
  "itemDiscountPercent" double precision,
  "itemDiscountedTotal" numeric(21,9),
  "itemTaxedTotal" numeric(21,9),
  "hsnCode" integer,
  "stockNotTransferred" double precision,
  "isFreeItem" boolean,
  "pricingRule" text,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "SalesInvoiceItem_parent_idx" on "SalesInvoiceItem" ("parent");

create table if not exists "PurchaseInvoiceItem" (
  "name" text not null,
  "item" text not null,
  "itemCode" text,
  "description" text,
  "rate" numeric(21,9) not null,
  "transferUnit" text,
  "transferQuantity" double precision not null,
  "qty" double precision,
  "unit" text,
  "batch" text,
  "quantity" double precision not null,
  "unitConversionFactor" double precision not null,
  "account" text not null,
  "tax" text,
  "amount" numeric(21,9),
  "setItemDiscountAmount" boolean,
  "itemDiscountAmount" numeric(21,9),
  "itemDiscountPercent" double precision,
  "itemDiscountedTotal" numeric(21,9),
  "itemTaxedTotal" numeric(21,9),
  "hsnCode" integer,
  "stockNotTransferred" double precision,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "PurchaseInvoiceItem_parent_idx" on "PurchaseInvoiceItem" ("parent");

create table if not exists "SalesQuoteItem" (
  "name" text not null,
  "item" text not null,
  "itemCode" text,
  "description" text,
  "rate" numeric(21,9) not null,
  "transferUnit" text,
  "transferQuantity" double precision not null,
  "qty" double precision,
  "unit" text,
  "batch" text,
  "quantity" double precision not null,
  "unitConversionFactor" double precision not null,
  "account" text not null,
  "tax" text,
  "amount" numeric(21,9),
  "setItemDiscountAmount" boolean,
  "itemDiscountAmount" numeric(21,9),
  "itemDiscountPercent" double precision,
  "itemDiscountedTotal" numeric(21,9),
  "itemTaxedTotal" numeric(21,9),
  "hsnCode" integer,
  "stockNotTransferred" double precision,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "SalesQuoteItem_parent_idx" on "SalesQuoteItem" ("parent");

create table if not exists "Shipment" (
  "name" text not null,
  "numberSeries" text not null,
  "party" text not null,
  "date" timestamptz not null,
  "grandTotal" numeric(21,9),
  "terms" text,
  "attachment" text,
  "isReturned" boolean,
  "backReference" text,
  "returnAgainst" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "ShipmentItem" (
  "name" text not null,
  "item" text not null,
  "location" text not null,
  "transferUnit" text,
  "transferQuantity" double precision not null,
  "unit" text,
  "batch" text,
  "serialNumber" text,
  "quantity" double precision not null,
  "unitConversionFactor" double precision not null,
  "rate" numeric(21,9) not null,
  "amount" numeric(21,9),
  "itemDiscountAmount" numeric(21,9),
  "itemDiscountPercent" double precision,
  "description" text,
  "hsnCode" integer,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "ShipmentItem_parent_idx" on "ShipmentItem" ("parent");

create table if not exists "PurchaseReceipt" (
  "name" text not null,
  "numberSeries" text not null,
  "party" text not null,
  "date" timestamptz not null,
  "grandTotal" numeric(21,9),
  "terms" text,
  "attachment" text,
  "isReturned" boolean,
  "backReference" text,
  "returnAgainst" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  "submitted" boolean not null,
  "cancelled" boolean not null,
  primary key ("name")
);

create table if not exists "PurchaseReceiptItem" (
  "name" text not null,
  "item" text not null,
  "location" text not null,
  "transferUnit" text,
  "transferQuantity" double precision not null,
  "unit" text,
  "batch" text,
  "serialNumber" text,
  "quantity" double precision not null,
  "unitConversionFactor" double precision not null,
  "rate" numeric(21,9) not null,
  "amount" numeric(21,9),
  "itemDiscountAmount" numeric(21,9),
  "itemDiscountPercent" double precision,
  "description" text,
  "hsnCode" integer,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "PurchaseReceiptItem_parent_idx" on "PurchaseReceiptItem" ("parent");

create table if not exists "ClosingAmounts" (
  "name" text not null,
  "paymentMethod" text not null,
  "openingAmount" numeric(21,9),
  "closingAmount" numeric(21,9),
  "expectedAmount" numeric(21,9),
  "differenceAmount" numeric(21,9),
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "ClosingAmounts_parent_idx" on "ClosingAmounts" ("parent");

create table if not exists "ClosingCash" (
  "name" text not null,
  "denomination" numeric(21,9) not null,
  "count" integer not null,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "ClosingCash_parent_idx" on "ClosingCash" ("parent");

create table if not exists "DefaultCashDenominations" (
  "name" text not null,
  "denomination" numeric(21,9) not null,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "DefaultCashDenominations_parent_idx" on "DefaultCashDenominations" ("parent");

create table if not exists "OpeningAmounts" (
  "name" text not null,
  "paymentMethod" text not null,
  "amount" numeric(21,9),
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "OpeningAmounts_parent_idx" on "OpeningAmounts" ("parent");

create table if not exists "OpeningCash" (
  "name" text not null,
  "denomination" numeric(21,9) not null,
  "count" integer not null,
  "idx" integer not null,
  "parent" text not null,
  "parentSchemaName" text not null,
  "parentFieldname" text not null,
  primary key ("parent", "name")
);
create index if not exists "OpeningCash_parent_idx" on "OpeningCash" ("parent");

create table if not exists "PatchRun" (
  "name" text not null,
  "failed" boolean,
  "version" text,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "SingleValue" (
  "name" text not null,
  "parent" text not null,
  "fieldname" text not null,
  "value" text not null,
  "createdBy" text not null,
  "modifiedBy" text not null,
  "created" timestamptz not null,
  "modified" timestamptz not null,
  primary key ("name")
);

create table if not exists "SystemSettings" (
  "name" text not null,
  "dateFormat" text not null,
  "hideGetStarted" boolean,
  "version" text,
  "allowFilterBypass" boolean,
  "removeFilter" boolean,
  "locale" text not null,
  "displayPrecision" integer not null,
  "currency" text not null,
  "internalPrecision" integer,
  "countryCode" text,
  "instanceId" text,
  "darkMode" boolean,
  "displayTermsAndConditions" boolean,
  "imageStorageBucket" text,
  primary key ("name")
);
`;
