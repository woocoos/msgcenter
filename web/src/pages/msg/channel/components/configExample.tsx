import Editor from '@/components/editor';
import { Drawer } from 'antd';


export default (props: {
  open: boolean;
  title?: string;
  onClose: () => void;
}) => {
  const text =
    `# the receiver name
name: 'team-X-mails'
# the email config
emailConfigs:
    # The email address to send notifications to
  - to: 'team-X+alerts@example.org'
    # The sender address
    from: "xxx@qq.com"
    # The SMTP host and port through which emails are sent. E.g. example.com:25
    smartHost: "smtp.qq.com:587"
    # Further headers email header key/value pairs.
    # Overrides any headers previously set by the notification implementation
    headers:
    # sets the auth type of the SMTP client
    # the vaule is "" or "PLAIN" or "LOGIN" or "CRAM-MD5"
    authType: "PLAIN"
    # The username to use for authentication
    authUsername: "xxx@qq.com"
    # The password to use for authentication
    authPassword: "xxx"
    # The identity to use for authentication
    authIdentity: ""
    # the CRAM-MD5 secret
    authSecret: ""
    # 写入追踪 header, 用于关联邮件发送回执与 Nlog
    traceIdHeader: "X-User-Notify-TraceId"
messageConfig:
  to: ""
  subject: ""
  redirect: ""
# the webhook config
webhookConfigs:
    # Whether to notify when alerts resolve
  - sendResolved: true
    # The platform type of the webhook robot
    # the value is ""(generic), "dingtalk", "feishu" or "wecom"
    receiveType: "wecom"
    # The robot webhook url, wecom authenticates with the key param in the url
    url: "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=xxx"
    # The signing secret, only dingtalk and feishu support signing, wecom does not
    secret: ""
    # The body template, required when receiveType is set;
    # dingtalk and wecom render markdown, feishu renders plain text
    body: "{{ range .Alerts }}{{ .Annotations.summary }}{{ end }}"
    `;


  return (
    <Drawer
      width={800}
      title={props.title}
      open={props?.open}
      maskClosable={false}
      onClose={() => {
        props.onClose?.();
      }}
    >
      <Editor
        className="adminx-editor"
        height="80vh"
        value={text}
        options={{
          readOnly: true,
        }}
        defaultLanguage="yaml"
      />
    </Drawer>
  );
};
