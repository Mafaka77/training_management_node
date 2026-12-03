const express = require('express');
const router = express.Router();
const multer = require("multer");
const upload = multer();
const fileUpload = require('../middlewares/file_upload_middleware')
const uploadCertificate = require('../middlewares/certificate_upload_middleware')
const { authenticate, authorizeRoles } = require("../middlewares/auth_middleware");
const authController = require('../controllers/admin/admin_auth_controller');
const trainingController = require('../controllers/admin/admin_training_controller');
const userController = require('../controllers/admin/admin_user_controller');
const trainingCourseController = require('../controllers/admin/admin_training_course_controller');
const trainingRoomController = require('../controllers/admin/admin_training_room_controller');
const trainingCategoryController = require('../controllers/admin/admin_training_category_controller');
const trainerController = require('../controllers/admin/admin_trainer_controller');
const traineeController = require('../controllers/admin/admin_trainee_controller');
const trainerProfileController = require('../controllers/trainer/trainer_profile_controller');
const trainerTrainingController = require('../controllers/trainer/trainer_training_controller');
const TrainingEnrollmentController = require('../controllers/admin/admin_training_enrollment_controller');
const CertificateController = require('../controllers/admin/admin_certificate_controller');
const ReleaseOrderController = require('../controllers/admin/admin_training_release_order_controller');
const roleController = require('../controllers/admin/admin_role_controller');
//AUTH
router.post('/login', upload.none(), authController.login);
router.get('/me', authenticate, upload.none(), authController.me);
router.post('/logout', authenticate, upload.none(), authController.logout);

//ROLE MANAGEMENT
router.post('/role', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), roleController.createRole);
router.get('/roles', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), roleController.getAllRoles);
router.get('/role/:id', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), roleController.getRoleById);
router.put('/role/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), roleController.updateRole);
router.delete('/role/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), roleController.deleteRole);
router.get('/role/:id/users', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), roleController.getRoleUsers);

//ADMIN ROLE.  ----------------------------------------------
//USER CONTROLLER
router.get('/get-all-roles', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), userController.getRoles);
router.get('/get-all-district', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), userController.getDistrict);
router.post('/create-user', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), userController.createUser);
router.get('/users', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), userController.getAllUsers);

//DEPARTMENT
router.post('/department', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_department_controller').createDepartment);
router.get('/departments', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_department_controller').getAllDepartments);
router.delete('/department/:departmentId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_department_controller').deleteDepartment);

//DEPARTMENT PARENT
router.post('/department-parent', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_department_parent_controller').createDepartmentParent);
router.get('/department-parents', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_department_parent_controller').getAllDepartmentParents);
router.get('/department-parent/:id', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_department_parent_controller').getDepartmentParentById);
router.put('/department-parent/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_department_parent_controller').updateDepartmentParent);
router.delete('/department-parent/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_department_parent_controller').deleteDepartmentParent);


//TRAINING ROOM
router.post('/submit-training-room', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainingRoomController.submitTrainingRoom);
router.get('/get-training-room', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingRoomController.getTrainingRoom);
router.delete('/room/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainingRoomController.deleteTrainingRoom);
router.put('/room/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainingRoomController.updateTrainingRoom);
router.get('/room/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainingRoomController.getTrainingRoomById);

//TRAINING CATEGORY
router.get('/get-training-category', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingCategoryController.getTrainingCategory);
router.post('/submit-training-category', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainingCategoryController.createTrainingCategory);
router.get('/training-category/:categoryId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainingCategoryController.getTrainingCategoryById)
router.put('/training-category/:categoryId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainingCategoryController.updateTrainingCategory)
router.delete('/training-category/:categoryId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainingCategoryController.deleteTrainingCategory)

//TRAINING PROGRAM
router.post('/submit-training-program', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), fileUpload.single('t_banner'), trainingController.submitTrainingProgram);
router.put('/program/:programId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), fileUpload.single('t_banner'), trainingController.updateTrainingProgram);
router.get('/get-all-training-program', authenticate, authorizeRoles('Admin', 'Director', 'Course Director', 'Joint Director'), upload.none(), trainingController.getTraining);
router.get('/program/:programId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.getTrainingById);
router.delete('/program/:programId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.deleteTrainingProgram);
router.get('/get-all-groups', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.getGroups);
router.get('/directors', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainingController.getTrainingDirectors)
router.put('/program/:programId/status', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.updateStatus);
router.get('/enrollments/:programId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.getEnrollmentsByProgram);
router.get('/enrollment/foundation-users', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.searchFoundationUsers);
router.get('/enrollment/foundation-users/group/:trainingId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.getFoundationUsersByGroup);
router.get('/enrollment/eligible-users/:trainingId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.getEligibleUsersByProgram);
router.post('/enrollment/:trainingId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.enrollInTraining);
router.get('/enrollment/history/:userId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.getTraineeEnrollmentHistory);
router.get('/enrollment/:enrollmentId/details', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingController.getEnrollmentDetails);
//TRAINING COURSE
router.post('/submit-training-course', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingCourseController.submitTrainingCourse);
router.get('/get-trainer', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingCourseController.getTrainer);
router.get('/get-all-training-course', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingCourseController.getAllTrainingCourse);
router.get(
    '/programs/:programId/courses',
    authenticate,
    authorizeRoles('Admin', 'Director', 'Course Director'),
    trainingCourseController.getCoursesByProgramId
);
router.delete('/course/:courseId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingCourseController.deleteTrainingCourse);
router.get('/course/:courseId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingCourseController.getCourseById);
router.put('/course/:courseId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainingCourseController.updateCourse);


//TRAINER
router.post('/trainer', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainerController.createTrainer);
router.get('/trainers', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainerController.getAllTrainers);
router.get('/trainer/:trainerId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), trainerController.getTrainerById);
router.delete('/trainer/:trainerId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainerController.deleteTrainer);
router.get('/districts', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainerController.getDistricts);
router.put('/trainer/:trainerId/toggle-status', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainerController.toggleTrainerStatus);
router.put('/trainer/:trainerId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), trainerController.updateTrainer);

//TRAINEE
router.get('/trainee/report/export', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), traineeController.exportTraineeReport);
router.get('/trainees', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), traineeController.getAllTrainee);
router.post('/trainee', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), traineeController.createTrainee);
router.get('/trainee/:traineeId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), traineeController.getTraineeById);
router.put('/trainee/:traineeId/blacklist', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), traineeController.blacklistTrainee);
router.put('/trainee/:traineeId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), traineeController.updateTrainee);
router.delete('/trainee/:traineeId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), traineeController.deleteTrainee);

router.post('/employee', authenticate, authorizeRoles('Admin', 'Director'), fileUpload.single('signature'), require('../controllers/admin/admin_employee_controller').submitEmployee);
router.get('/employees', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_employee_controller').getEmployees);
router.get('/employee/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_employee_controller').getEmployeeById);
router.put('/employee/:id', authenticate, authorizeRoles('Admin', 'Director'), fileUpload.single('signature'), require('../controllers/admin/admin_employee_controller').updateEmployee);
router.put('/employee/:id/toggle-status', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_employee_controller').toggleEmployeeStatus);
router.delete('/employee/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_employee_controller').deleteEmployee);
//ENROLLMENT
router.get('/enrollments', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), TrainingEnrollmentController.getAllEnrollment);
router.get('/enrollment/:enrollmentId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), TrainingEnrollmentController.getEnrollmentById);
router.patch('/enrollment/:enrollmentId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), TrainingEnrollmentController.updateEnrollmentStatus);
router.delete('/enrollment/:enrollmentId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), TrainingEnrollmentController.deleteEnrollment);


//DOCUMENTS
router.post('/documents', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), fileUpload.array('documents', 10), require('../controllers/admin/admin_document_controller').submitDocument);
router.delete('/document/:id', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_document_controller').deleteDocument);
router.get('/documents', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_document_controller').getAllDocuments);
router.get('/document/:id', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_document_controller').getDocumentById);
router.put('/document/:id', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), fileUpload.single('document'), require('../controllers/admin/admin_document_controller').updateDocument);

//TICKET
router.get('/tickets', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_ticket_controller').getAllTickets);
router.get('/ticket/:ticketId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_ticket_controller').getTicketById);
router.post('/ticket/:ticketId/replies', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_ticket_controller').replyTicket);
router.put('/ticket/:ticketId/status', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_ticket_controller').changeStatus);

//FAQ
router.post('/faqs', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_faq_controller').submitFaq);
router.get('/faqs', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_faq_controller').getAllFaq);
router.get('/faqs/:faqId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_faq_controller').getFaqById);
router.put('/faqs/:faqId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_faq_controller').updateFaq);
router.delete('/faqs/:faqId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_faq_controller').deleteFaq);

//EVALUATION QUESTIONS
router.post('/evaluation-question', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_evaluation_question_controller').createEvaluationQuestion)
router.get('/evaluation-questions', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_evaluation_question_controller').getAllEvaluationQuestions)
router.delete('/evaluation-question/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_evaluation_question_controller').deleteEvaluationQuestion)

//EVALUATION ANSWERS
router.get('/evaluations/training/:trainingId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_evaluation_controller').fetchEvaluationByTrainingId)
router.get('/evaluations/:evaluationId', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_evaluation_controller').fetchEvaluationById)

//MATERIALS
router.get('/materials/:programId', authenticate, authorizeRoles('Admin', 'Trainer', 'Director'), upload.none(), require('../controllers/admin/admin_material_controller').getMaterials);
router.post('/material', authenticate, authorizeRoles('Admin', 'Trainer', 'Director'), fileUpload.array('materials', 1), require('../controllers/admin/admin_material_controller').submitMaterial)
router.delete('/material/:id', authenticate, authorizeRoles('Admin', 'Trainer', 'Director'), upload.none(), require('../controllers/admin/admin_material_controller').deleteMaterial)

//GEO LOCATION
router.get('/locations', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_location_controller').getLocations)
router.get('/location/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_location_controller').getLocationById)
router.post('/location', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_location_controller').createLocation)
router.put('/location/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_location_controller').updateLocation)
router.delete('/location/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_location_controller').deleteLocation)

//ATTENDANCE
router.post('/session/attendance', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_attendance_controller').markAttendance)
router.get('/session/:sessionId/attendance', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_attendance_controller').getSessionAttendance)
router.get('/training/:programId/attendance', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_attendance_controller').getFullAttendance)
router.get('/training/:programId/attendance/export', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_attendance_controller').exportProgramAttendance)
router.get('/trainee/:traineeId/attendance', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_attendance_controller').getTraineeAttendanceDetails)

//-----------------------------------
//TRAINER ROLE
router.get('/trainer/me', authenticate, authorizeRoles('Trainer'), upload.none(), trainerProfileController.me);
router.put('/trainer/proficiency', authenticate, authorizeRoles('Trainer'), fileUpload.single('profile_picture'), trainerProfileController.updateProficiency);
router.get('/trainer/training/program', authenticate, authorizeRoles('Trainer'), upload.none(), trainerTrainingController.getMyTraining);
router.get('/trainer/session/:sessionId/trainees', authenticate, authorizeRoles('Trainer'), upload.none(), trainerTrainingController.getSessionTrainees)
router.post('/trainer/attendance/trainee/:sessionId', authenticate, authorizeRoles('Trainer'), upload.none(), trainerTrainingController.markAttendance);
// router.post('/trainer/training/:programId/material', authenticate, authorizeRoles('Trainer'), fileUpload.array('materials',1), trainerTrainingController.uploadMaterial);
router.get('/trainer/training/:programId/materials', authenticate, authorizeRoles('Trainer'), upload.none(), trainerTrainingController.getMyMaterials);
router.get('/trainer/training/:courseId', authenticate, authorizeRoles('Trainer'), upload.none(), trainerTrainingController.getTrainingById);
router.post('/trainer/document', authenticate, authorizeRoles('Trainer'), fileUpload.array('documents', 1), require('../controllers/trainer/trainer_document_controller').submitDocument);

//DIRECTOR
router.get('/director/program', authenticate, authorizeRoles('Director'), upload.none(), require('../controllers/trainer/director_controller').getPrograms);


//BANNER
router.post('/banner', authenticate, authorizeRoles('Admin', 'Director'), fileUpload.single('banner'), require('../controllers/admin/admin_banner_controller').uploadBanner);
router.get('/banners', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_banner_controller').getAllBanners);
router.delete('/banner/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_banner_controller').deleteBanner);

//DASHBOARD
router.get('/stats', authenticate, authorizeRoles('Admin', 'Trainer'), upload.none(), require('../controllers/admin/admin_dashboard_controller').getStats);

//NOTIFICATION
const notificationController = require('../controllers/notification_controller');
router.get('/notifications/all', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), notificationController.getNotifications);
router.get('/notifications/stats', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), notificationController.getNotificationStats);
router.get('/notifications/program/:programId/enrollees-summary', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), notificationController.getProgramEnrolleesSummary);
const tokenController = require('../controllers/token_controller');
router.post('/fcm/register-token', authenticate, upload.none(), tokenController.registerToken);
router.post('/fcm/delete-token', authenticate, upload.none(), tokenController.deleteToken);
router.post("/fcm/send-notification", authenticate, authorizeRoles('Admin', 'Director'), fileUpload.single('image'), notificationController.sendToUser);
router.post("/fcm/send-program-notification", authenticate, authorizeRoles('Admin', 'Director'), fileUpload.single('image'), notificationController.sendToProgram);
router.post('/fcm/notify/all-users', authenticate, authorizeRoles('Admin', 'Director'), fileUpload.single('image'), notificationController.sendToAllUsers);
router.delete('/notification/:id', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), notificationController.deleteNotification);

//DASHBOARD
router.get('/notifications', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_dashboard_controller').fetchNotification)
router.patch('/notification/:id/read', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_dashboard_controller').readNotification)
router.patch('/notifications/read-all', authenticate, authorizeRoles('Admin', 'Director'), upload.none(), require('../controllers/admin/admin_dashboard_controller').readAllNotifications)

//CERTIFICATE AND ORDERS
router.get('/training/:trainingId/release-order/generate', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), ReleaseOrderController.generateReleaseOrder)
// router.get('/training/:trainingId/release-order/download', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), ReleaseOrderController.downloadReleaseOrder)
router.post('/training/:trainingId/release-order/store', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), fileUpload.single('release-order'), ReleaseOrderController.generateAndStoreReleaseOrder);
router.get('/training/:trainingId/release-order', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), ReleaseOrderController.getReleaseOrder);
router.delete('/training/:trainingId/release-order', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), ReleaseOrderController.deleteReleaseOrder);
router.get('/training/:trainingId/release-order/prepare-esign', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), ReleaseOrderController.prepareForESign)
router.post('/emSignerSuccessResponse/:trainingId', upload.none(), ReleaseOrderController.emSignerSuccessResponse)

//CERTIFICATE
router.get('/trainee/:traineeId/certificate', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_certificate_controller').getTraineeCertificateDetails)
// router.post('/trainee/:traineeId/certificate/store', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), uploadCertificate.single('certificate'), require('../controllers/admin/admin_certificate_controller').storeCertificate)
router.post('/certificate/generate-server', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_certificate_controller').generateAndStoreCertificate);
router.post('/certificate/batch-generate/:trainingId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_certificate_controller').batchGenerateCertificates);
router.get('/certificates/:trainingId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_certificate_controller').fetchCertificates);
router.get('/certificate/:id/prepare-esign', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_certificate_controller').prepareForESign);
router.post('/certificate/:certificateId/training/:trainingId/success', upload.none(), require('../controllers/admin/admin_certificate_controller').certificateSuccessResponse)
router.get('/verify-certificate/:id', require('../controllers/admin/admin_certificate_controller').verifyCertificate)
router.delete('/certificates/:trainingId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_certificate_controller').deleteAllCertificates);
router.delete('/certificate/:certificateId', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), require('../controllers/admin/admin_certificate_controller').deleteCertificate)
//SELECTED TRAINEE ORDERS
router.get('/training/:trainingId/enrollment/order', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), TrainingEnrollmentController.generateSelectedTraineesOrder);
router.post('/training/enrollment/order/store', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), fileUpload.single('release-order'), TrainingEnrollmentController.storeSelectedListOrder);
router.get('/training/:trainingId/enrollment/order/:id/esign', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), TrainingEnrollmentController.prepareForESign);
router.post('/training/:trainingId/enrollment/order/:id/success', upload.none(), TrainingEnrollmentController.enrolledOrderSuccessResponse);
router.get('/training/:trainingId/enrollment/orders', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), TrainingEnrollmentController.fetchEnrolledOrdersByTraining);
router.delete('/training/enrollment/order/:id/delete', authenticate, authorizeRoles('Admin', 'Director', 'Course Director'), upload.none(), TrainingEnrollmentController.deleteEnrolledOrder);
module.exports = router;

















