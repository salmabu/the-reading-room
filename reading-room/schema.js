export default {
  "MEMBER": {
    "MemberID": "PK",
    "FirstName": "",
    "LastName": "",
    "DateOfBirth": "",
    "StreetAddress": "",
    "ZipCode": "FK",
    "MembershipStatus": "",
    "MembershipTypeID": "FK"
  },
  "MEMBER_PHONE": {
    "MemberID": "PK/FK",
    "PhoneNumber": "PK"
  },
  "MEMBER_EMAIL": {
    "MemberID": "PK/FK",
    "EmailAddress": "PK"
  },
  "MEMBERSHIP_TYPE": {
    "MembershipTypeID": "PK",
    "TypeName": "",
    "Description": "",
    "ValidityPeriod": "",
    "PolicyID": "FK"
  },
  "BORROWING_POLICY": {
    "PolicyID": "PK",
    "MaxItems": "",
    "LoanDuration": "",
    "MaxRenewals": "",
    "DailyFineRate": ""
  },
  "LIBRARY_CARD": {
    "CardID": "PK",
    "CardNumber": "",
    "IssueDate": "",
    "ExpiryDate": "",
    "CardStatus": "",
    "MemberID": "FK"
  },
  "BOOK": {
    "BookID": "PK",
    "Title": "",
    "ISBN": "",
    "PublicationYear": "",
    "Edition": "",
    "Language": "",
    "PublisherID": "FK"
  },
  "AUTHOR": {
    "AuthorID": "PK",
    "AuthorFirstName": "",
    "AuthorLastName": ""
  },
  "CATEGORY": {
    "CategoryID": "PK",
    "CategoryName": "",
    "Description": ""
  },
  "PUBLISHER": {
    "PublisherID": "PK",
    "PublisherName": "",
    "Country": "",
    "Website": ""
  },
  "PHYSICAL_BOOK": {
    "PhysicalBookID": "PK",
    "Barcode": "",
    "ShelfLocation": "",
    "Condition": "",
    "AvailabilityStatus": "",
    "BookID": "FK",
    "SectionID": "FK"
  },
  "E_BOOK": {
    "EBookID": "PK",
    "Format": "",
    "AccessURL": "",
    "BookID": "FK"
  },
  "AUDIOBOOK": {
    "AudiobookID": "PK",
    "Duration": "",
    "AudioFormat": "",
    "AccessURL": "",
    "BookID": "FK"
  },
  "BOOK_AUTHOR": {
    "BookID": "PK/FK",
    "AuthorID": "PK/FK"
  },
  "BOOK_CATEGORY": {
    "BookID": "PK/FK",
    "CategoryID": "PK/FK"
  },
  "LOAN": {
    "LoanID": "PK",
    "BorrowDate": "",
    "DueDate": "",
    "ReturnDate": "",
    "RenewalCount": "",
    "LastRenewalDate": "",
    "MemberID": "FK",
    "PhysicalBookID": "FK"
  },
  "BOOK_RESERVATION": {
    "ReservationID": "PK",
    "ReservationDate": "",
    "ReservationStatus": "",
    "ExpiryDate": "",
    "MemberID": "FK",
    "BookID": "FK"
  },
  "FINE": {
    "FineID": "PK",
    "Amount": "",
    "Reason": "",
    "IssuedDate": "",
    "PaymentStatus": "",
    "PaymentDate": "",
    "PaymentMethod": "",
    "AmountPaid": "",
    "LoanID": "FK"
  },
  "BOOK_REVIEW": {
    "ReviewID": "PK",
    "Rating": "",
    "ReviewText": "",
    "ReviewDate": "",
    "MemberID": "FK",
    "BookID": "FK"
  },
  "LOST_ITEM_REPORT": {
    "ReportID": "PK",
    "ReportDate": "",
    "LossDetails": "",
    "ReportStatus": "",
    "MemberID": "FK",
    "PhysicalBookID": "FK"
  },
  "LIBRARY_BRANCH": {
    "BranchID": "PK",
    "BranchName": "",
    "StreetAddress": "",
    "ZipCode": "FK",
    "OpeningDate": ""
  },
  "LIBRARY_BRANCH_PHONE": {
    "BranchID": "PK/FK",
    "PhoneNumber": "PK"
  },
  "LIBRARY_SECTION": {
    "SectionID": "PK",
    "SectionName": "",
    "FloorNumber": "",
    "Description": "",
    "BranchID": "FK"
  },
  "ROOM": {
    "RoomID": "PK",
    "RoomNumber": "",
    "Capacity": "",
    "RoomStatus": "",
    "BranchID": "FK"
  },
  "ROOM_BOOKING": {
    "BookingID": "PK",
    "StartDateTime": "",
    "EndDateTime": "",
    "BookingStatus": "",
    "MemberID": "FK",
    "RoomID": "FK"
  },
  "COMPUTER": {
    "ComputerID": "PK",
    "ComputerNumber": "",
    "ComputerStatus": "",
    "OperatingSystem": "",
    "BranchID": "FK"
  },
  "LIBRARY_PRINTER": {
    "PrinterID": "PK",
    "PrinterNumber": "",
    "PrinterType": "",
    "PrinterStatus": "",
    "Location": "",
    "BranchID": "FK"
  },
  "LIBRARIAN": {
    "LibrarianID": "PK",
    "FirstName": "",
    "LastName": "",
    "WorkEmail": "",
    "JobTitle": "",
    "BranchID": "FK"
  },
  "LIBRARY_STAFF_SHIFT": {
    "ShiftID": "PK",
    "ShiftDate": "",
    "StartTime": "",
    "EndTime": "",
    "LibrarianID": "FK"
  },
  "DAMAGE_REPORT": {
    "DamageReportID": "PK",
    "ReportDate": "",
    "DamageDescription": "",
    "RepairCost": "",
    "PhysicalBookID": "FK",
    "LibrarianID": "FK"
  },
  "BOOK_MAINTENANCE": {
    "MaintenanceID": "PK",
    "MaintenanceDate": "",
    "MaintenanceType": "",
    "MaintenanceStatus": "",
    "Cost": "",
    "PhysicalBookID": "FK",
    "LibrarianID": "FK"
  },
  "BOOK_DONATION": {
    "DonationID": "PK",
    "DonationDate": "",
    "DonorName": "",
    "DonationStatus": "",
    "PhysicalBookID": "FK",
    "BranchID": "FK"
  },
  "PURCHASE_ORDER": {
    "OrderID": "PK",
    "OrderDate": "",
    "TotalAmount": "",
    "OrderStatus": "",
    "SupplierID": "FK",
    "LibrarianID": "FK"
  },
  "ORDER_ITEM": {
    "OrderItemID": "PK",
    "Quantity": "",
    "UnitPrice": "",
    "OrderID": "FK",
    "BookID": "FK"
  },
  "SUPPLIER": {
    "SupplierID": "PK",
    "SupplierName": ""
  },
  "SUPPLIER_PHONE": {
    "SupplierID": "PK/FK",
    "PhoneNumber": "PK"
  },
  "SUPPLIER_EMAIL": {
    "SupplierID": "PK/FK",
    "ContactEmail": "PK"
  },
  "ZIP_CODE_REGION": {
    "ZipCode": "PK",
    "City": "",
    "State": ""
  }
};
