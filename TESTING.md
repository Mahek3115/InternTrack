#### \# InternTrack - Testing Documentation

#### 

#### \## Testing Overview

#### Manual testing was performed to verify the main features, validation, error handling, API responses, and database connectivity of the InternTrack application.

#### 

#### \## Test Results

#### 

#### | Test ID | Test Scenario | Expected Result | Actual Result | Status |

#### |---|---|---|---|---|

#### | TC-01 | Create internship application | Application should be saved | Application created successfully | PASS |

#### | TC-02 | View dashboard and applications | Application data should be displayed | Dashboard and application list loaded successfully | PASS |

#### | TC-03 | Update application | Updated details should be saved | Application updated successfully | PASS |

#### | TC-04 | Delete application | Application should be deleted | Application deleted successfully | PASS |

#### | TC-05 | Search and filter applications | Matching applications should be displayed | Manually tested | PASS |

#### | TC-06 | Empty and invalid form fields | Validation errors should be displayed | Manually tested | PASS |

#### | TC-07 | Invalid application IDs | Appropriate error should be displayed | Invalid ID and missing application errors displayed | PASS |

#### | TC-08 | Backend API validation | Invalid requests should return error responses | Empty fields, invalid status, and malformed JSON handled correctly | PASS |

#### | TC-09 | MongoDB connection failure | Backend should report connection failure | Invalid MongoDB connection detected | PASS |

#### | TC-10 | Frontend when backend is unavailable | Error message should be displayed without crashing | API Disconnected message displayed; dashboard remained usable | PASS |

#### 

#### \## Tools Used

#### \- Manual browser testing

#### \- PowerShell

#### \- cURL

#### \- MongoDB Atlas

#### \- CodeZero

#### 

#### \## Conclusion

#### All 10 documented test scenarios were completed. The application was checked for CRUD operations, validation, API error handling, database connectivity, and frontend behavior when the backend was unavailable.

