import { WHITELIST_REDUCER } from "@/constants/utils";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Action,
  combineSlices,
  configureStore,
  ThunkAction,
} from "@reduxjs/toolkit";
import { getPersistConfig } from "redux-deep-persist";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import { accountApi } from "./api/accountApi";
import { fileApi } from "./api/fileApi";
import { quizApi } from "./api/quizApi";
import { quizContentApi } from "./api/quizContentApi";
import { quizHistoryApi } from "./api/quizHistory";
import { userApi } from "./api/userApi";
import accountSlice from "./slice/accountSlice";

const rootReducer = combineSlices({
  account: accountSlice,

  [accountApi.reducerPath]: accountApi.reducer,
  [fileApi.reducerPath]: fileApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
  [quizApi.reducerPath]: quizApi.reducer,
  [quizContentApi.reducerPath]: quizContentApi.reducer,
  [quizHistoryApi.reducerPath]: quizHistoryApi.reducer,
});

const persistConfig = getPersistConfig({
  key: "root",
  storage: AsyncStorage,
  whitelist: WHITELIST_REDUCER,
  rootReducer,
});

export const store = configureStore({
  reducer: persistReducer(persistConfig, rootReducer),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(
      accountApi.middleware,
      fileApi.middleware,
      userApi.middleware,
      quizApi.middleware,
      quizContentApi.middleware,
      quizHistoryApi.middleware
    ),
});

export type AppDispatch = typeof store.dispatch;
export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
