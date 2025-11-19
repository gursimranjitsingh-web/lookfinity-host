/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "query CcMe {\n  ccMe {\n    id\n    fullName\n    email\n    phoneNumber\n    status\n    profilePic\n    alias\n    internal_external\n    isDeleted\n    role {\n      id\n      name\n      description\n      isDeleted\n      displayName\n      permissions {\n        id\n        name\n        description\n        displayName\n      } \n      custom\n      userCount\n    }\n    front {\n      id\n      name\n      isDefault\n      business {\n        id\n        name\n        type\n        activeTabs {\n          isVisible\n          path\n        }\n      }\n    }\n    team {\n      id\n      name\n      teamAlias\n      isDefault\n    }\n    agency {\n      id\n      name\n      email\n      status\n      alias\n      description\n      userCount\n      frontCount\n      teamCount\n      platformCount\n      assetsCount\n    }\n    department {\n      id\n      name\n    }\n    userSettings {\n      id\n      settingOptions {\n        timeZone\n        offset\n        currency\n        name\n        language\n      }\n      isDeleted\n    }\n  }\n}": typeof types.CcMeDocument,
    "\nmutation NotificationSeenUnseenMessage(\n  $messageId: [ID!]\n  $seen: Boolean\n  $isMarkAll: Boolean\n  $serviceId: ID\n) {\n  notificationSeenUnseenMessage(\n    messageId: $messageId\n    seen: $seen\n    isMarkAll: $isMarkAll\n    serviceId: $serviceId\n  ) {\n    data {\n      id\n      seen\n    }\n  }\n}\n": typeof types.NotificationSeenUnseenMessageDocument,
    "\nmutation NotificationUpdateServiceInfo($isService: Boolean!, $serviceId: ID!) {\n  notificationUpdateServiceInfo(isService: $isService, serviceId: $serviceId) {\n    data {\n      id\n      isService\n      isserviceType\n    }\n    message\n  }\n}": typeof types.NotificationUpdateServiceInfoDocument,
    "\nmutation NotificationUpdateServiceTypeInfo($isServiceType: Boolean!, $serviceId: ID!, $serviceTypeId: [ID]!) {\n  notificationUpdateServiceTypeInfo(isServiceType: $isServiceType, serviceId: $serviceId, serviceTypeId: $serviceTypeId) {\n    message\n    data {\n      id\n      isService\n      isserviceType\n    }\n  }\n}": typeof types.NotificationUpdateServiceTypeInfoDocument,
    "\n mutation NotificationResetService {\n  notificationResetService {\n    data {\n      id\n      isService\n      isserviceType\n      userId\n    }\n    message\n  }\n}": typeof types.NotificationResetServiceDocument,
    "\n  mutation NotificationCategoryRequest($message: String!) {\n    notificationCategoryRequest(message: $message) {\n      message\n      data\n    }\n  }\n": typeof types.NotificationCategoryRequestDocument,
    "\nquery NotificationMessages($serviceId: ID, $isUnread: Boolean, $pagination: notificationMessagePaginationInput) {\n  notificationMessages(serviceId: $serviceId, isUnread: $isUnread, pagination: $pagination) {\n    data {\n      id\n      message\n      seen\n      userId\n      teamId\n      frontId\n      agencyId\n      reDirectUrl\n      createdAt\n      platform\n      service {\n        id\n        name\n      }\n      servicetype {\n        id\n        name\n      }\n    }\n    message\n    totalCount\n  }\n}\n": typeof types.NotificationMessagesDocument,
    "\n  query NotificationServices {\n    notificationServices {\n      data {\n        value: id\n        label: name\n      }\n    }\n  }": typeof types.NotificationServicesDocument,
    "\nquery NotificationsCount {\n  notificationMessages(isUnread: true) {\n    totalCount\n  }\n}": typeof types.NotificationsCountDocument,
    "\nquery NotificationSystemAlerts {\n  notificationSystemAlerts {\n    data {\n      id\n      name\n      description\n      servicetype {\n        id\n        name\n        userServiceType {\n          isserviceType\n          servicetypeId\n          userId\n        }\n      }\n      userService {\n        isService\n        serviceId\n        userId\n      }\n    }\n    message\n  }\n}  \n": typeof types.NotificationSystemAlertsDocument,
    "\nquery GetServiceWiseNotification($serviceId: ID, $isUnread: Boolean) {\n  notificationMessages(serviceId: $serviceId, isUnread: $isUnread) {\n    data{\n      service {\n        id\n        name\n      }\n      seen\n    }\n    totalCount\n  }\n}\n": typeof types.GetServiceWiseNotificationDocument,
    "\nsubscription NotificationSubscription {\n  notificationListen {\n    agencyId\n    createdAt\n    frontId\n    message\n    id\n    reDirectUrl\n    seen\n    service {\n      id\n      name\n    }\n    servicetype {\n      id\n      name\n    }\n    teamId\n    userId\n  }\n}": typeof types.NotificationSubscriptionDocument,
};
const documents: Documents = {
    "query CcMe {\n  ccMe {\n    id\n    fullName\n    email\n    phoneNumber\n    status\n    profilePic\n    alias\n    internal_external\n    isDeleted\n    role {\n      id\n      name\n      description\n      isDeleted\n      displayName\n      permissions {\n        id\n        name\n        description\n        displayName\n      } \n      custom\n      userCount\n    }\n    front {\n      id\n      name\n      isDefault\n      business {\n        id\n        name\n        type\n        activeTabs {\n          isVisible\n          path\n        }\n      }\n    }\n    team {\n      id\n      name\n      teamAlias\n      isDefault\n    }\n    agency {\n      id\n      name\n      email\n      status\n      alias\n      description\n      userCount\n      frontCount\n      teamCount\n      platformCount\n      assetsCount\n    }\n    department {\n      id\n      name\n    }\n    userSettings {\n      id\n      settingOptions {\n        timeZone\n        offset\n        currency\n        name\n        language\n      }\n      isDeleted\n    }\n  }\n}": types.CcMeDocument,
    "\nmutation NotificationSeenUnseenMessage(\n  $messageId: [ID!]\n  $seen: Boolean\n  $isMarkAll: Boolean\n  $serviceId: ID\n) {\n  notificationSeenUnseenMessage(\n    messageId: $messageId\n    seen: $seen\n    isMarkAll: $isMarkAll\n    serviceId: $serviceId\n  ) {\n    data {\n      id\n      seen\n    }\n  }\n}\n": types.NotificationSeenUnseenMessageDocument,
    "\nmutation NotificationUpdateServiceInfo($isService: Boolean!, $serviceId: ID!) {\n  notificationUpdateServiceInfo(isService: $isService, serviceId: $serviceId) {\n    data {\n      id\n      isService\n      isserviceType\n    }\n    message\n  }\n}": types.NotificationUpdateServiceInfoDocument,
    "\nmutation NotificationUpdateServiceTypeInfo($isServiceType: Boolean!, $serviceId: ID!, $serviceTypeId: [ID]!) {\n  notificationUpdateServiceTypeInfo(isServiceType: $isServiceType, serviceId: $serviceId, serviceTypeId: $serviceTypeId) {\n    message\n    data {\n      id\n      isService\n      isserviceType\n    }\n  }\n}": types.NotificationUpdateServiceTypeInfoDocument,
    "\n mutation NotificationResetService {\n  notificationResetService {\n    data {\n      id\n      isService\n      isserviceType\n      userId\n    }\n    message\n  }\n}": types.NotificationResetServiceDocument,
    "\n  mutation NotificationCategoryRequest($message: String!) {\n    notificationCategoryRequest(message: $message) {\n      message\n      data\n    }\n  }\n": types.NotificationCategoryRequestDocument,
    "\nquery NotificationMessages($serviceId: ID, $isUnread: Boolean, $pagination: notificationMessagePaginationInput) {\n  notificationMessages(serviceId: $serviceId, isUnread: $isUnread, pagination: $pagination) {\n    data {\n      id\n      message\n      seen\n      userId\n      teamId\n      frontId\n      agencyId\n      reDirectUrl\n      createdAt\n      platform\n      service {\n        id\n        name\n      }\n      servicetype {\n        id\n        name\n      }\n    }\n    message\n    totalCount\n  }\n}\n": types.NotificationMessagesDocument,
    "\n  query NotificationServices {\n    notificationServices {\n      data {\n        value: id\n        label: name\n      }\n    }\n  }": types.NotificationServicesDocument,
    "\nquery NotificationsCount {\n  notificationMessages(isUnread: true) {\n    totalCount\n  }\n}": types.NotificationsCountDocument,
    "\nquery NotificationSystemAlerts {\n  notificationSystemAlerts {\n    data {\n      id\n      name\n      description\n      servicetype {\n        id\n        name\n        userServiceType {\n          isserviceType\n          servicetypeId\n          userId\n        }\n      }\n      userService {\n        isService\n        serviceId\n        userId\n      }\n    }\n    message\n  }\n}  \n": types.NotificationSystemAlertsDocument,
    "\nquery GetServiceWiseNotification($serviceId: ID, $isUnread: Boolean) {\n  notificationMessages(serviceId: $serviceId, isUnread: $isUnread) {\n    data{\n      service {\n        id\n        name\n      }\n      seen\n    }\n    totalCount\n  }\n}\n": types.GetServiceWiseNotificationDocument,
    "\nsubscription NotificationSubscription {\n  notificationListen {\n    agencyId\n    createdAt\n    frontId\n    message\n    id\n    reDirectUrl\n    seen\n    service {\n      id\n      name\n    }\n    servicetype {\n      id\n      name\n    }\n    teamId\n    userId\n  }\n}": types.NotificationSubscriptionDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query CcMe {\n  ccMe {\n    id\n    fullName\n    email\n    phoneNumber\n    status\n    profilePic\n    alias\n    internal_external\n    isDeleted\n    role {\n      id\n      name\n      description\n      isDeleted\n      displayName\n      permissions {\n        id\n        name\n        description\n        displayName\n      } \n      custom\n      userCount\n    }\n    front {\n      id\n      name\n      isDefault\n      business {\n        id\n        name\n        type\n        activeTabs {\n          isVisible\n          path\n        }\n      }\n    }\n    team {\n      id\n      name\n      teamAlias\n      isDefault\n    }\n    agency {\n      id\n      name\n      email\n      status\n      alias\n      description\n      userCount\n      frontCount\n      teamCount\n      platformCount\n      assetsCount\n    }\n    department {\n      id\n      name\n    }\n    userSettings {\n      id\n      settingOptions {\n        timeZone\n        offset\n        currency\n        name\n        language\n      }\n      isDeleted\n    }\n  }\n}"): (typeof documents)["query CcMe {\n  ccMe {\n    id\n    fullName\n    email\n    phoneNumber\n    status\n    profilePic\n    alias\n    internal_external\n    isDeleted\n    role {\n      id\n      name\n      description\n      isDeleted\n      displayName\n      permissions {\n        id\n        name\n        description\n        displayName\n      } \n      custom\n      userCount\n    }\n    front {\n      id\n      name\n      isDefault\n      business {\n        id\n        name\n        type\n        activeTabs {\n          isVisible\n          path\n        }\n      }\n    }\n    team {\n      id\n      name\n      teamAlias\n      isDefault\n    }\n    agency {\n      id\n      name\n      email\n      status\n      alias\n      description\n      userCount\n      frontCount\n      teamCount\n      platformCount\n      assetsCount\n    }\n    department {\n      id\n      name\n    }\n    userSettings {\n      id\n      settingOptions {\n        timeZone\n        offset\n        currency\n        name\n        language\n      }\n      isDeleted\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\nmutation NotificationSeenUnseenMessage(\n  $messageId: [ID!]\n  $seen: Boolean\n  $isMarkAll: Boolean\n  $serviceId: ID\n) {\n  notificationSeenUnseenMessage(\n    messageId: $messageId\n    seen: $seen\n    isMarkAll: $isMarkAll\n    serviceId: $serviceId\n  ) {\n    data {\n      id\n      seen\n    }\n  }\n}\n"): (typeof documents)["\nmutation NotificationSeenUnseenMessage(\n  $messageId: [ID!]\n  $seen: Boolean\n  $isMarkAll: Boolean\n  $serviceId: ID\n) {\n  notificationSeenUnseenMessage(\n    messageId: $messageId\n    seen: $seen\n    isMarkAll: $isMarkAll\n    serviceId: $serviceId\n  ) {\n    data {\n      id\n      seen\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\nmutation NotificationUpdateServiceInfo($isService: Boolean!, $serviceId: ID!) {\n  notificationUpdateServiceInfo(isService: $isService, serviceId: $serviceId) {\n    data {\n      id\n      isService\n      isserviceType\n    }\n    message\n  }\n}"): (typeof documents)["\nmutation NotificationUpdateServiceInfo($isService: Boolean!, $serviceId: ID!) {\n  notificationUpdateServiceInfo(isService: $isService, serviceId: $serviceId) {\n    data {\n      id\n      isService\n      isserviceType\n    }\n    message\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\nmutation NotificationUpdateServiceTypeInfo($isServiceType: Boolean!, $serviceId: ID!, $serviceTypeId: [ID]!) {\n  notificationUpdateServiceTypeInfo(isServiceType: $isServiceType, serviceId: $serviceId, serviceTypeId: $serviceTypeId) {\n    message\n    data {\n      id\n      isService\n      isserviceType\n    }\n  }\n}"): (typeof documents)["\nmutation NotificationUpdateServiceTypeInfo($isServiceType: Boolean!, $serviceId: ID!, $serviceTypeId: [ID]!) {\n  notificationUpdateServiceTypeInfo(isServiceType: $isServiceType, serviceId: $serviceId, serviceTypeId: $serviceTypeId) {\n    message\n    data {\n      id\n      isService\n      isserviceType\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n mutation NotificationResetService {\n  notificationResetService {\n    data {\n      id\n      isService\n      isserviceType\n      userId\n    }\n    message\n  }\n}"): (typeof documents)["\n mutation NotificationResetService {\n  notificationResetService {\n    data {\n      id\n      isService\n      isserviceType\n      userId\n    }\n    message\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation NotificationCategoryRequest($message: String!) {\n    notificationCategoryRequest(message: $message) {\n      message\n      data\n    }\n  }\n"): (typeof documents)["\n  mutation NotificationCategoryRequest($message: String!) {\n    notificationCategoryRequest(message: $message) {\n      message\n      data\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\nquery NotificationMessages($serviceId: ID, $isUnread: Boolean, $pagination: notificationMessagePaginationInput) {\n  notificationMessages(serviceId: $serviceId, isUnread: $isUnread, pagination: $pagination) {\n    data {\n      id\n      message\n      seen\n      userId\n      teamId\n      frontId\n      agencyId\n      reDirectUrl\n      createdAt\n      platform\n      service {\n        id\n        name\n      }\n      servicetype {\n        id\n        name\n      }\n    }\n    message\n    totalCount\n  }\n}\n"): (typeof documents)["\nquery NotificationMessages($serviceId: ID, $isUnread: Boolean, $pagination: notificationMessagePaginationInput) {\n  notificationMessages(serviceId: $serviceId, isUnread: $isUnread, pagination: $pagination) {\n    data {\n      id\n      message\n      seen\n      userId\n      teamId\n      frontId\n      agencyId\n      reDirectUrl\n      createdAt\n      platform\n      service {\n        id\n        name\n      }\n      servicetype {\n        id\n        name\n      }\n    }\n    message\n    totalCount\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query NotificationServices {\n    notificationServices {\n      data {\n        value: id\n        label: name\n      }\n    }\n  }"): (typeof documents)["\n  query NotificationServices {\n    notificationServices {\n      data {\n        value: id\n        label: name\n      }\n    }\n  }"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\nquery NotificationsCount {\n  notificationMessages(isUnread: true) {\n    totalCount\n  }\n}"): (typeof documents)["\nquery NotificationsCount {\n  notificationMessages(isUnread: true) {\n    totalCount\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\nquery NotificationSystemAlerts {\n  notificationSystemAlerts {\n    data {\n      id\n      name\n      description\n      servicetype {\n        id\n        name\n        userServiceType {\n          isserviceType\n          servicetypeId\n          userId\n        }\n      }\n      userService {\n        isService\n        serviceId\n        userId\n      }\n    }\n    message\n  }\n}  \n"): (typeof documents)["\nquery NotificationSystemAlerts {\n  notificationSystemAlerts {\n    data {\n      id\n      name\n      description\n      servicetype {\n        id\n        name\n        userServiceType {\n          isserviceType\n          servicetypeId\n          userId\n        }\n      }\n      userService {\n        isService\n        serviceId\n        userId\n      }\n    }\n    message\n  }\n}  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\nquery GetServiceWiseNotification($serviceId: ID, $isUnread: Boolean) {\n  notificationMessages(serviceId: $serviceId, isUnread: $isUnread) {\n    data{\n      service {\n        id\n        name\n      }\n      seen\n    }\n    totalCount\n  }\n}\n"): (typeof documents)["\nquery GetServiceWiseNotification($serviceId: ID, $isUnread: Boolean) {\n  notificationMessages(serviceId: $serviceId, isUnread: $isUnread) {\n    data{\n      service {\n        id\n        name\n      }\n      seen\n    }\n    totalCount\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\nsubscription NotificationSubscription {\n  notificationListen {\n    agencyId\n    createdAt\n    frontId\n    message\n    id\n    reDirectUrl\n    seen\n    service {\n      id\n      name\n    }\n    servicetype {\n      id\n      name\n    }\n    teamId\n    userId\n  }\n}"): (typeof documents)["\nsubscription NotificationSubscription {\n  notificationListen {\n    agencyId\n    createdAt\n    frontId\n    message\n    id\n    reDirectUrl\n    seen\n    service {\n      id\n      name\n    }\n    servicetype {\n      id\n      name\n    }\n    teamId\n    userId\n  }\n}"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;