declare module '@mailchimp/mailchimp_marketing' {
  interface MailchimpConfig {
    apiKey?: string;
    server?: string;
  }

  interface SetListMemberParams {
    email_address: string;
    status: 'subscribed' | 'unsubscribed' | 'cleaned' | 'pending' | 'transactional';
    merge_fields?: Record<string, any>;
  }

  interface Lists {
    setListMember(
      listId: string,
      subscriberHash: string,
      body: SetListMemberParams
    ): Promise<any>;
    addListMember(
      listId: string,
      body: SetListMemberParams
    ): Promise<any>;
  }

  interface Mailchimp {
    setConfig(config: MailchimpConfig): void;
    lists: Lists;
  }

  const mailchimp: Mailchimp;
  export default mailchimp;
}

