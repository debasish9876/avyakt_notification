/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/sendToUser/route";
exports.ids = ["app/api/sendToUser/route"];
exports.modules = {

/***/ "(rsc)/./app/api/sendToUser/route.ts":
/*!*************************************!*\
  !*** ./app/api/sendToUser/route.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var firebase_admin__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! firebase-admin */ \"firebase-admin\");\n/* harmony import */ var firebase_admin__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(firebase_admin__WEBPACK_IMPORTED_MODULE_1__);\n\n\n// Initialize Firebase Admin SDK\nif (!(firebase_admin__WEBPACK_IMPORTED_MODULE_1___default().apps).length) {\n    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\\\n/g, \"\\n\");\n    firebase_admin__WEBPACK_IMPORTED_MODULE_1___default().initializeApp({\n        credential: firebase_admin__WEBPACK_IMPORTED_MODULE_1___default().credential.cert({\n            projectId: process.env.FIREBASE_PROJECT_ID,\n            privateKeyId: process.env.FIREBASE_PRIVATE_KEY_ID,\n            privateKey: privateKey,\n            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,\n            clientId: process.env.FIREBASE_CLIENT_ID,\n            clientCertUrl: process.env.FIREBASE_CLIENT_CERT_URL\n        })\n    });\n}\nconst db = firebase_admin__WEBPACK_IMPORTED_MODULE_1___default().firestore();\nasync function POST(request) {\n    try {\n        const { title, body, imageUrl, email } = await request.json();\n        if (!title || !body || !email) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: \"Title, body, and email are required\"\n            }, {\n                status: 400\n            });\n        }\n        let userRecord;\n        try {\n            userRecord = await firebase_admin__WEBPACK_IMPORTED_MODULE_1___default().auth().getUserByEmail(email);\n        } catch (authError) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: `User with email ${email} not found in Firebase Auth`\n            }, {\n                status: 404\n            });\n        }\n        const uid = userRecord.uid;\n        const userDocRef = db.collection(\"users\").doc(uid);\n        const userDoc = await userDocRef.get();\n        if (!userDoc.exists) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: `User document not found for ${email}`\n            }, {\n                status: 404\n            });\n        }\n        const userData = userDoc.data();\n        const fcmToken = userData?.fcmToken;\n        if (!fcmToken) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: `No valid FCM token found for user ${email}`\n            }, {\n                status: 404\n            });\n        }\n        // Prepare notification payload\n        const payload = {\n            token: fcmToken,\n            notification: {\n                title,\n                body,\n                ...imageUrl && {\n                    imageUrl\n                }\n            },\n            data: {\n                title,\n                body,\n                ...imageUrl && {\n                    imageUrl\n                }\n            }\n        };\n        // Send notification\n        const response = await firebase_admin__WEBPACK_IMPORTED_MODULE_1___default().messaging().send(payload);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            message: `Notification sent successfully to ${email}`,\n            messageId: response,\n            userEmail: email\n        });\n    } catch (error) {\n        console.error(\"Error sending notification:\", error);\n        if (error instanceof Error && error.message.includes(\"registration-token-not-registered\")) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: \"FCM token is invalid or expired\"\n            }, {\n                status: 400\n            });\n        }\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: \"Internal server error\"\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL3NlbmRUb1VzZXIvcm91dGUudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUE0RDtBQUMxQjtBQUVsQyxnQ0FBZ0M7QUFDaEMsSUFBSSxDQUFDQyw0REFBVSxDQUFDRSxNQUFNLEVBQUU7SUFDdEIsTUFBTUMsYUFBYUMsUUFBUUMsR0FBRyxDQUFDQyxvQkFBb0IsRUFBRUMsUUFBUSxRQUFRO0lBRXJFUCxtRUFBbUIsQ0FBQztRQUNsQlMsWUFBWVQsZ0VBQWdCLENBQUNVLElBQUksQ0FBQztZQUNoQ0MsV0FBV1AsUUFBUUMsR0FBRyxDQUFDTyxtQkFBbUI7WUFDMUNDLGNBQWNULFFBQVFDLEdBQUcsQ0FBQ1MsdUJBQXVCO1lBQ2pEWCxZQUFZQTtZQUNaWSxhQUFhWCxRQUFRQyxHQUFHLENBQUNXLHFCQUFxQjtZQUM5Q0MsVUFBVWIsUUFBUUMsR0FBRyxDQUFDYSxrQkFBa0I7WUFDeENDLGVBQWVmLFFBQVFDLEdBQUcsQ0FBQ2Usd0JBQXdCO1FBQ3JEO0lBQ0Y7QUFDRjtBQUVBLE1BQU1DLEtBQUtyQiwrREFBZTtBQUVuQixlQUFldUIsS0FBS0MsT0FBb0I7SUFDN0MsSUFBSTtRQUNGLE1BQU0sRUFBRUMsS0FBSyxFQUFFQyxJQUFJLEVBQUVDLFFBQVEsRUFBRUMsS0FBSyxFQUFFLEdBQUcsTUFBTUosUUFBUUssSUFBSTtRQUUzRCxJQUFJLENBQUNKLFNBQVMsQ0FBQ0MsUUFBUSxDQUFDRSxPQUFPO1lBQzdCLE9BQU83QixxREFBWUEsQ0FBQzhCLElBQUksQ0FBQztnQkFBRUMsT0FBTztZQUFzQyxHQUFHO2dCQUFFQyxRQUFRO1lBQUk7UUFDM0Y7UUFFQSxJQUFJQztRQUNKLElBQUk7WUFDRkEsYUFBYSxNQUFNaEMsMERBQVUsR0FBR2tDLGNBQWMsQ0FBQ047UUFDakQsRUFBRSxPQUFPTyxXQUFXO1lBQ2xCLE9BQU9wQyxxREFBWUEsQ0FBQzhCLElBQUksQ0FBQztnQkFBRUMsT0FBTyxDQUFDLGdCQUFnQixFQUFFRixNQUFNLDJCQUEyQixDQUFDO1lBQUMsR0FBRztnQkFBRUcsUUFBUTtZQUFJO1FBQzNHO1FBRUEsTUFBTUssTUFBTUosV0FBV0ksR0FBRztRQUUxQixNQUFNQyxhQUFhaEIsR0FBR2lCLFVBQVUsQ0FBQyxTQUFTQyxHQUFHLENBQUNIO1FBQzlDLE1BQU1JLFVBQVUsTUFBTUgsV0FBV0ksR0FBRztRQUVwQyxJQUFJLENBQUNELFFBQVFFLE1BQU0sRUFBRTtZQUNuQixPQUFPM0MscURBQVlBLENBQUM4QixJQUFJLENBQUM7Z0JBQUVDLE9BQU8sQ0FBQyw0QkFBNEIsRUFBRUYsT0FBTztZQUFDLEdBQUc7Z0JBQUVHLFFBQVE7WUFBSTtRQUM1RjtRQUVBLE1BQU1ZLFdBQVdILFFBQVFJLElBQUk7UUFFN0IsTUFBTUMsV0FBV0YsVUFBVUU7UUFFM0IsSUFBSSxDQUFDQSxVQUFVO1lBQ2IsT0FBTzlDLHFEQUFZQSxDQUFDOEIsSUFBSSxDQUFDO2dCQUFFQyxPQUFPLENBQUMsa0NBQWtDLEVBQUVGLE9BQU87WUFBQyxHQUFHO2dCQUFFRyxRQUFRO1lBQUk7UUFDbEc7UUFFQSwrQkFBK0I7UUFDL0IsTUFBTWUsVUFBbUM7WUFDdkNDLE9BQU9GO1lBQ1BHLGNBQWM7Z0JBQ1p2QjtnQkFDQUM7Z0JBQ0EsR0FBSUMsWUFBWTtvQkFBRUE7Z0JBQVMsQ0FBQztZQUM5QjtZQUNBaUIsTUFBTTtnQkFDSm5CO2dCQUNBQztnQkFDQSxHQUFJQyxZQUFZO29CQUFFQTtnQkFBUyxDQUFDO1lBQzlCO1FBQ0Y7UUFFQSxvQkFBb0I7UUFDcEIsTUFBTXNCLFdBQVcsTUFBTWpELCtEQUFlLEdBQUdtRCxJQUFJLENBQUNMO1FBRTlDLE9BQU8vQyxxREFBWUEsQ0FBQzhCLElBQUksQ0FBQztZQUN2QnVCLFNBQVMsQ0FBQyxrQ0FBa0MsRUFBRXhCLE9BQU87WUFDckR5QixXQUFXSjtZQUNYSyxXQUFXMUI7UUFDYjtJQUNGLEVBQUUsT0FBT0UsT0FBTztRQUNkeUIsUUFBUXpCLEtBQUssQ0FBQywrQkFBK0JBO1FBRTdDLElBQUlBLGlCQUFpQjBCLFNBQVMxQixNQUFNc0IsT0FBTyxDQUFDSyxRQUFRLENBQUMsc0NBQXNDO1lBQ3pGLE9BQU8xRCxxREFBWUEsQ0FBQzhCLElBQUksQ0FBQztnQkFBRUMsT0FBTztZQUFrQyxHQUFHO2dCQUFFQyxRQUFRO1lBQUk7UUFDdkY7UUFFQSxPQUFPaEMscURBQVlBLENBQUM4QixJQUFJLENBQUM7WUFBRUMsT0FBTztRQUF3QixHQUFHO1lBQUVDLFFBQVE7UUFBSTtJQUM3RTtBQUNGIiwic291cmNlcyI6WyJDOlxcVXNlcnNcXFVTRVJcXERlc2t0b3BcXG5vdGlfYXZcXGFwcFxcYXBpXFxzZW5kVG9Vc2VyXFxyb3V0ZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyB0eXBlIE5leHRSZXF1ZXN0LCBOZXh0UmVzcG9uc2UgfSBmcm9tIFwibmV4dC9zZXJ2ZXJcIlxuaW1wb3J0IGFkbWluIGZyb20gXCJmaXJlYmFzZS1hZG1pblwiXG5cbi8vIEluaXRpYWxpemUgRmlyZWJhc2UgQWRtaW4gU0RLXG5pZiAoIWFkbWluLmFwcHMubGVuZ3RoKSB7XG4gIGNvbnN0IHByaXZhdGVLZXkgPSBwcm9jZXNzLmVudi5GSVJFQkFTRV9QUklWQVRFX0tFWT8ucmVwbGFjZSgvXFxcXG4vZywgXCJcXG5cIilcblxuICBhZG1pbi5pbml0aWFsaXplQXBwKHtcbiAgICBjcmVkZW50aWFsOiBhZG1pbi5jcmVkZW50aWFsLmNlcnQoe1xuICAgICAgcHJvamVjdElkOiBwcm9jZXNzLmVudi5GSVJFQkFTRV9QUk9KRUNUX0lELFxuICAgICAgcHJpdmF0ZUtleUlkOiBwcm9jZXNzLmVudi5GSVJFQkFTRV9QUklWQVRFX0tFWV9JRCxcbiAgICAgIHByaXZhdGVLZXk6IHByaXZhdGVLZXksXG4gICAgICBjbGllbnRFbWFpbDogcHJvY2Vzcy5lbnYuRklSRUJBU0VfQ0xJRU5UX0VNQUlMLFxuICAgICAgY2xpZW50SWQ6IHByb2Nlc3MuZW52LkZJUkVCQVNFX0NMSUVOVF9JRCxcbiAgICAgIGNsaWVudENlcnRVcmw6IHByb2Nlc3MuZW52LkZJUkVCQVNFX0NMSUVOVF9DRVJUX1VSTCxcbiAgICB9KSxcbiAgfSlcbn1cblxuY29uc3QgZGIgPSBhZG1pbi5maXJlc3RvcmUoKVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gUE9TVChyZXF1ZXN0OiBOZXh0UmVxdWVzdCkge1xuICB0cnkge1xuICAgIGNvbnN0IHsgdGl0bGUsIGJvZHksIGltYWdlVXJsLCBlbWFpbCB9ID0gYXdhaXQgcmVxdWVzdC5qc29uKClcblxuICAgIGlmICghdGl0bGUgfHwgIWJvZHkgfHwgIWVtYWlsKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogXCJUaXRsZSwgYm9keSwgYW5kIGVtYWlsIGFyZSByZXF1aXJlZFwiIH0sIHsgc3RhdHVzOiA0MDAgfSlcbiAgICB9XG5cbiAgICBsZXQgdXNlclJlY29yZFxuICAgIHRyeSB7XG4gICAgICB1c2VyUmVjb3JkID0gYXdhaXQgYWRtaW4uYXV0aCgpLmdldFVzZXJCeUVtYWlsKGVtYWlsKVxuICAgIH0gY2F0Y2ggKGF1dGhFcnJvcikge1xuICAgICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6IGBVc2VyIHdpdGggZW1haWwgJHtlbWFpbH0gbm90IGZvdW5kIGluIEZpcmViYXNlIEF1dGhgIH0sIHsgc3RhdHVzOiA0MDQgfSlcbiAgICB9XG5cbiAgICBjb25zdCB1aWQgPSB1c2VyUmVjb3JkLnVpZFxuXG4gICAgY29uc3QgdXNlckRvY1JlZiA9IGRiLmNvbGxlY3Rpb24oXCJ1c2Vyc1wiKS5kb2ModWlkKVxuICAgIGNvbnN0IHVzZXJEb2MgPSBhd2FpdCB1c2VyRG9jUmVmLmdldCgpXG5cbiAgICBpZiAoIXVzZXJEb2MuZXhpc3RzKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogYFVzZXIgZG9jdW1lbnQgbm90IGZvdW5kIGZvciAke2VtYWlsfWAgfSwgeyBzdGF0dXM6IDQwNCB9KVxuICAgIH1cblxuICAgIGNvbnN0IHVzZXJEYXRhID0gdXNlckRvYy5kYXRhKClcblxuICAgIGNvbnN0IGZjbVRva2VuID0gdXNlckRhdGE/LmZjbVRva2VuXG5cbiAgICBpZiAoIWZjbVRva2VuKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogYE5vIHZhbGlkIEZDTSB0b2tlbiBmb3VuZCBmb3IgdXNlciAke2VtYWlsfWAgfSwgeyBzdGF0dXM6IDQwNCB9KVxuICAgIH1cblxuICAgIC8vIFByZXBhcmUgbm90aWZpY2F0aW9uIHBheWxvYWRcbiAgICBjb25zdCBwYXlsb2FkOiBhZG1pbi5tZXNzYWdpbmcuTWVzc2FnZSA9IHtcbiAgICAgIHRva2VuOiBmY21Ub2tlbixcbiAgICAgIG5vdGlmaWNhdGlvbjoge1xuICAgICAgICB0aXRsZSxcbiAgICAgICAgYm9keSxcbiAgICAgICAgLi4uKGltYWdlVXJsICYmIHsgaW1hZ2VVcmwgfSksXG4gICAgICB9LFxuICAgICAgZGF0YToge1xuICAgICAgICB0aXRsZSxcbiAgICAgICAgYm9keSxcbiAgICAgICAgLi4uKGltYWdlVXJsICYmIHsgaW1hZ2VVcmwgfSksXG4gICAgICB9LFxuICAgIH1cblxuICAgIC8vIFNlbmQgbm90aWZpY2F0aW9uXG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBhZG1pbi5tZXNzYWdpbmcoKS5zZW5kKHBheWxvYWQpXG5cbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oe1xuICAgICAgbWVzc2FnZTogYE5vdGlmaWNhdGlvbiBzZW50IHN1Y2Nlc3NmdWxseSB0byAke2VtYWlsfWAsXG4gICAgICBtZXNzYWdlSWQ6IHJlc3BvbnNlLFxuICAgICAgdXNlckVtYWlsOiBlbWFpbCxcbiAgICB9KVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvciBzZW5kaW5nIG5vdGlmaWNhdGlvbjpcIiwgZXJyb3IpXG5cbiAgICBpZiAoZXJyb3IgaW5zdGFuY2VvZiBFcnJvciAmJiBlcnJvci5tZXNzYWdlLmluY2x1ZGVzKFwicmVnaXN0cmF0aW9uLXRva2VuLW5vdC1yZWdpc3RlcmVkXCIpKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogXCJGQ00gdG9rZW4gaXMgaW52YWxpZCBvciBleHBpcmVkXCIgfSwgeyBzdGF0dXM6IDQwMCB9KVxuICAgIH1cblxuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGVycm9yOiBcIkludGVybmFsIHNlcnZlciBlcnJvclwiIH0sIHsgc3RhdHVzOiA1MDAgfSlcbiAgfVxufVxuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsImFkbWluIiwiYXBwcyIsImxlbmd0aCIsInByaXZhdGVLZXkiLCJwcm9jZXNzIiwiZW52IiwiRklSRUJBU0VfUFJJVkFURV9LRVkiLCJyZXBsYWNlIiwiaW5pdGlhbGl6ZUFwcCIsImNyZWRlbnRpYWwiLCJjZXJ0IiwicHJvamVjdElkIiwiRklSRUJBU0VfUFJPSkVDVF9JRCIsInByaXZhdGVLZXlJZCIsIkZJUkVCQVNFX1BSSVZBVEVfS0VZX0lEIiwiY2xpZW50RW1haWwiLCJGSVJFQkFTRV9DTElFTlRfRU1BSUwiLCJjbGllbnRJZCIsIkZJUkVCQVNFX0NMSUVOVF9JRCIsImNsaWVudENlcnRVcmwiLCJGSVJFQkFTRV9DTElFTlRfQ0VSVF9VUkwiLCJkYiIsImZpcmVzdG9yZSIsIlBPU1QiLCJyZXF1ZXN0IiwidGl0bGUiLCJib2R5IiwiaW1hZ2VVcmwiLCJlbWFpbCIsImpzb24iLCJlcnJvciIsInN0YXR1cyIsInVzZXJSZWNvcmQiLCJhdXRoIiwiZ2V0VXNlckJ5RW1haWwiLCJhdXRoRXJyb3IiLCJ1aWQiLCJ1c2VyRG9jUmVmIiwiY29sbGVjdGlvbiIsImRvYyIsInVzZXJEb2MiLCJnZXQiLCJleGlzdHMiLCJ1c2VyRGF0YSIsImRhdGEiLCJmY21Ub2tlbiIsInBheWxvYWQiLCJ0b2tlbiIsIm5vdGlmaWNhdGlvbiIsInJlc3BvbnNlIiwibWVzc2FnaW5nIiwic2VuZCIsIm1lc3NhZ2UiLCJtZXNzYWdlSWQiLCJ1c2VyRW1haWwiLCJjb25zb2xlIiwiRXJyb3IiLCJpbmNsdWRlcyJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./app/api/sendToUser/route.ts\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2FsendToUser%2Froute&page=%2Fapi%2FsendToUser%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2FsendToUser%2Froute.ts&appDir=C%3A%5CUsers%5CUSER%5CDesktop%5Cnoti_av%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CUSER%5CDesktop%5Cnoti_av&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2FsendToUser%2Froute&page=%2Fapi%2FsendToUser%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2FsendToUser%2Froute.ts&appDir=C%3A%5CUsers%5CUSER%5CDesktop%5Cnoti_av%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CUSER%5CDesktop%5Cnoti_av&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_USER_Desktop_noti_av_app_api_sendToUser_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/sendToUser/route.ts */ \"(rsc)/./app/api/sendToUser/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/sendToUser/route\",\n        pathname: \"/api/sendToUser\",\n        filename: \"route\",\n        bundlePath: \"app/api/sendToUser/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\USER\\\\Desktop\\\\noti_av\\\\app\\\\api\\\\sendToUser\\\\route.ts\",\n    nextConfigOutput,\n    userland: C_Users_USER_Desktop_noti_av_app_api_sendToUser_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZzZW5kVG9Vc2VyJTJGcm91dGUmcGFnZT0lMkZhcGklMkZzZW5kVG9Vc2VyJTJGcm91dGUmYXBwUGF0aHM9JnBhZ2VQYXRoPXByaXZhdGUtbmV4dC1hcHAtZGlyJTJGYXBpJTJGc2VuZFRvVXNlciUyRnJvdXRlLnRzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNVU0VSJTVDRGVza3RvcCU1Q25vdGlfYXYlNUNhcHAmcGFnZUV4dGVuc2lvbnM9dHN4JnBhZ2VFeHRlbnNpb25zPXRzJnBhZ2VFeHRlbnNpb25zPWpzeCZwYWdlRXh0ZW5zaW9ucz1qcyZyb290RGlyPUMlM0ElNUNVc2VycyU1Q1VTRVIlNUNEZXNrdG9wJTVDbm90aV9hdiZpc0Rldj10cnVlJnRzY29uZmlnUGF0aD10c2NvbmZpZy5qc29uJmJhc2VQYXRoPSZhc3NldFByZWZpeD0mbmV4dENvbmZpZ091dHB1dD0mcHJlZmVycmVkUmVnaW9uPSZtaWRkbGV3YXJlQ29uZmlnPWUzMCUzRCEiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7QUFBK0Y7QUFDdkM7QUFDcUI7QUFDaUI7QUFDOUY7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCLHlHQUFtQjtBQUMzQztBQUNBLGNBQWMsa0VBQVM7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBLFlBQVk7QUFDWixDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0EsUUFBUSxzREFBc0Q7QUFDOUQ7QUFDQSxXQUFXLDRFQUFXO0FBQ3RCO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDMEY7O0FBRTFGIiwic291cmNlcyI6WyIiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQXBwUm91dGVSb3V0ZU1vZHVsZSB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3JvdXRlLW1vZHVsZXMvYXBwLXJvdXRlL21vZHVsZS5jb21waWxlZFwiO1xuaW1wb3J0IHsgUm91dGVLaW5kIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvcm91dGUta2luZFwiO1xuaW1wb3J0IHsgcGF0Y2hGZXRjaCBhcyBfcGF0Y2hGZXRjaCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2xpYi9wYXRjaC1mZXRjaFwiO1xuaW1wb3J0ICogYXMgdXNlcmxhbmQgZnJvbSBcIkM6XFxcXFVzZXJzXFxcXFVTRVJcXFxcRGVza3RvcFxcXFxub3RpX2F2XFxcXGFwcFxcXFxhcGlcXFxcc2VuZFRvVXNlclxcXFxyb3V0ZS50c1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvc2VuZFRvVXNlci9yb3V0ZVwiLFxuICAgICAgICBwYXRobmFtZTogXCIvYXBpL3NlbmRUb1VzZXJcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL3NlbmRUb1VzZXIvcm91dGVcIlxuICAgIH0sXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCJDOlxcXFxVc2Vyc1xcXFxVU0VSXFxcXERlc2t0b3BcXFxcbm90aV9hdlxcXFxhcHBcXFxcYXBpXFxcXHNlbmRUb1VzZXJcXFxccm91dGUudHNcIixcbiAgICBuZXh0Q29uZmlnT3V0cHV0LFxuICAgIHVzZXJsYW5kXG59KTtcbi8vIFB1bGwgb3V0IHRoZSBleHBvcnRzIHRoYXQgd2UgbmVlZCB0byBleHBvc2UgZnJvbSB0aGUgbW9kdWxlLiBUaGlzIHNob3VsZFxuLy8gYmUgZWxpbWluYXRlZCB3aGVuIHdlJ3ZlIG1vdmVkIHRoZSBvdGhlciByb3V0ZXMgdG8gdGhlIG5ldyBmb3JtYXQuIFRoZXNlXG4vLyBhcmUgdXNlZCB0byBob29rIGludG8gdGhlIHJvdXRlLlxuY29uc3QgeyB3b3JrQXN5bmNTdG9yYWdlLCB3b3JrVW5pdEFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MgfSA9IHJvdXRlTW9kdWxlO1xuZnVuY3Rpb24gcGF0Y2hGZXRjaCgpIHtcbiAgICByZXR1cm4gX3BhdGNoRmV0Y2goe1xuICAgICAgICB3b3JrQXN5bmNTdG9yYWdlLFxuICAgICAgICB3b3JrVW5pdEFzeW5jU3RvcmFnZVxuICAgIH0pO1xufVxuZXhwb3J0IHsgcm91dGVNb2R1bGUsIHdvcmtBc3luY1N0b3JhZ2UsIHdvcmtVbml0QXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2FsendToUser%2Froute&page=%2Fapi%2FsendToUser%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2FsendToUser%2Froute.ts&appDir=C%3A%5CUsers%5CUSER%5CDesktop%5Cnoti_av%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CUSER%5CDesktop%5Cnoti_av&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(ssr)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "../app-render/after-task-async-storage.external":
/*!***********************************************************************************!*\
  !*** external "next/dist/server/app-render/after-task-async-storage.external.js" ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/after-task-async-storage.external.js");

/***/ }),

/***/ "../app-render/work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "firebase-admin":
/*!*********************************!*\
  !*** external "firebase-admin" ***!
  \*********************************/
/***/ ((module) => {

"use strict";
module.exports = require("firebase-admin");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@opentelemetry"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2FsendToUser%2Froute&page=%2Fapi%2FsendToUser%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2FsendToUser%2Froute.ts&appDir=C%3A%5CUsers%5CUSER%5CDesktop%5Cnoti_av%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CUSER%5CDesktop%5Cnoti_av&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();