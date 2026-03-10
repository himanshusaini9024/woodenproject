/* eslint-disable prefer-const */
import axios from 'axios';
import { getCookie } from 'cookies-next';
import { ArrowLeft, Headset, Paperclip, User } from 'lucide-react';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { io } from 'socket.io-client';
import TicketSidebar from './TicketSidebar';
interface Attachment {
  id: number;
  name: string;
  attachment_url: string;
  content_type: string;
}

interface customFields {
  cf_order_id?: string;
  cf_product_id?: string;
  cf_material_code?: string;
  cf_product_category796083?: string;
  cf_product_name?: string;
  cf_product_subcategory?: string;
  cf_zendesk_ticket_id?: string;
}

interface Ticket {
  id: number;
  subject: string;
  description_text: string;
  status: number;
  status_label: string;
  priority: number;
  created_at: string;
  attachments: Attachment[];
  customFields: customFields;
  custom_fields: customFields;
}

interface Conversation {
  id: number;
  body_text: string;
  body: string;
  user_id: number | null;
  incoming: boolean;
  private: boolean;
  created_at: string;
  from_email: string | null;
  attachments: Attachment[];
}

const parseCustomDate = (dateStr: string): Date | null => {
  if (!dateStr) return null;

  const match = dateStr.match(
    /(\d{2})-(\d{2})-(\d{4}) (\d{1,2}):(\d{2}):(\d{2}) (AM|PM)/i
  );
  if (!match) return null;

  let [, day, month, year, hour, minute, second, ampm] = match;
  let h = parseInt(hour, 10);
  if (ampm.toUpperCase() === 'PM' && h < 12) h += 12;
  if (ampm.toUpperCase() === 'AM' && h === 12) h = 0;

  const isoStr = `${year}-${month}-${day}T${h.toString().padStart(2, '0')}:${minute}:${second}`;
  const parsed = new Date(isoStr);
  return isNaN(parsed.getTime()) ? null : parsed;
};

export default function TicketDetailPage() {
  const router = useRouter();
  const { ticket_id } = router.query;
  let decodedId: string | null = null;

  if (ticket_id && typeof ticket_id === 'string') {
    try {
      decodedId = Buffer.from(ticket_id, 'base64').toString('utf-8');
    } catch (error) {
      console.error('Error decoding ticket ID:', error);
    }
  }

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [attachments, setAttachments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyMessage, setReplyMessage] = useState('');
  const [replyFiles, setReplyFiles] = useState<File[]>([]);
  const [replying, setReplying] = useState(false);
  const [replyError, setReplyError] = useState('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const token = getCookie('woodenstreetUserAuthToken');

  useEffect(() => {
    if (decodedId) {
      fetchTicket();
    }
  }, [decodedId]);

  useEffect(() => {
    if (!decodedId) return;

    const socket = io(process.env.NEXT_PUBLIC_API_BASE_URL as string, {
      transports: ['websocket'],
    });
    socket.emit('joinChat', `${decodedId}`);

    socket.on('connect', () => {
      console.log('✅ Connected to socket:', socket.id);
    });
    socket.on('connect_error', (err) => {
      console.error('Socket connect error:', err.message);
    });
    socket.emit('joinChat', `${decodedId}`);

    socket.on('ticket-reply', (data: any) => {
      if (data.ticket_id?.toString() === decodedId?.toString()) {
        setConversations((prev) => [...prev, data.reply]);
      }
    });

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from socket');
    });

    return () => {
      socket.disconnect();
    };
  }, [decodedId]);

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!decodedId) return;
    if (ticket?.status_label === 'Closed') {
      return null;
    }

    if (!replyMessage.trim()) {
      toast.error('Reply message cannot be empty.');
      return;
    }

    //Attachment validation
    if (replyFiles.length > 0) {
      const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/jpg',
        'application/pdf',
      ];
      const maxSize = 15 * 1024 * 1024; // 15 MB

      const invalidFiles = replyFiles.filter(
        (file) => !allowedTypes.includes(file.type) || file.size > maxSize
      );

      if (invalidFiles.length > 0) {
        const invalidNames = invalidFiles.map((file) =>
          !allowedTypes.includes(file.type)
            ? `${file.name} — invalid type`
            : `${file.name} — exceeds 15 MB`
        );

        toast.error(
          `Some files were rejected:\n\n${invalidNames.join('\n')}\n\nAllowed: JPG, PNG, PDF (≤15MB each)`
        );
        return; //Stop sending the reply
      }
    }

    try {
      setReplying(true);
      setReplyError('');

      const formData = new FormData();
      formData.append('body', replyMessage);
      if (replyFiles.length > 0) {
        replyFiles.forEach((file) => {
          formData.append('attachments', file);
        });
      }

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/freshdesk/ticket/${decodedId}/reply`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTimeout(() => {
        const chatScroll = document.getElementById('chat-scroll');
        if (chatScroll) chatScroll.scrollTop = chatScroll.scrollHeight;
      }, 100);

      setReplyMessage('');
      setReplyFiles([]);
      toast.success('Reply sent successfully');
    } catch (err: any) {
      console.error('Reply error:', err);
      setReplyError(
        err?.response?.data?.message ||
          'Something went wrong while sending reply.'
      );
    } finally {
      setReplying(false);
    }
  };

  const fetchTicket = async () => {
    try {
      setLoading(true);

      const response: any = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/freshdesk/ticket/${decodedId}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      setTicket(data.data.ticket);
      setConversations(data.data.conversations);
      setAttachments(data.data.attachments);
    } catch (error) {
      console.error('Error fetching ticket:', error);
    } finally {
      setLoading(false);
    }
  };
  if (loading)
    return <div className="p-8 text-secondary500">Loading ticket...</div>;
  if (!ticket) return <div className="p-8 text-red-500">Ticket not found</div>;

  return (
    <div className="max-w-7xl mx-auto mt-6 px-4 flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-[79%] flex flex-col rounded-lg shadow border border-secondary200 max-h-[580px]">
        {/* Header */}
        <div className="flex break-all justify-start items-start p-2 border-b bg-blue-50 border-secondary200 rounded-tl-lg rounded-tr-lg">
          <p
            onClick={() => router.push('/help-center/tickets?default=create')}
            className="text-secondarytext font-pangrammedium flex justify-center gap-1 items-start cursor-pointer hover:text-darkColor tracking-wide"
          >
            <ArrowLeft className="w-5 h-5 text-secondarytext " />
            <span className=" block w-72 md:w-full">
              Ticket #{ticket?.custom_fields?.cf_zendesk_ticket_id || ticket.id}{' '}
              -
              {/* <span className="block font-pangramregular text-xs">
                {ticket.subject}
              </span> */}
            </span>
          </p>
          {/* <div className="font-bold text-gray-700">Ticket #{ticket.id}</div> */}
          {/* <div className="font-pangrammedium text-sm tracking-wide text-secondarytext">
           
          </div> */}
          <div></div>
        </div>

        {/* Scrollable Chat + Reply Area */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Chat messages scrollable */}
          <div
            className="flex-1 overflow-y-auto p-2 space-y-4 bg-white"
            style={{ minHeight: 0 }}
            id="chat-scroll"
          >
            <>
              <div className="text-font13 text-secondary600 font-pangramregular tracking-wide">
                {(() => {
                  let text = ticket.description_text || '';
                  const marker = 'Created Date -';

                  // If the marker exists, strip everything after it
                  const markerIndex = text.indexOf(marker);
                  if (markerIndex !== -1) {
                    text = text.substring(0, markerIndex).trim();
                  }

                  return text;
                })()}
              </div>
              <div className="text-sm text-gray-600">
                {ticket.attachments && (
                  <div className="mt-2 flex flex-wrap gap-4">
                    {ticket.attachments.map((att) => (
                      <>
                        {att.content_type.startsWith('image/') ? (
                          <div
                            onClick={() => setPreviewImage(att.attachment_url)}
                            className="cursor-pointer"
                          >
                            <img
                              src={att.attachment_url}
                              alt={att.name}
                              className="rounded border hover:opacity-80 transition"
                              height={100}
                              width={100}
                            />
                          </div>
                        ) : (
                          <a
                            href={att.attachment_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                          >
                            {att.name}
                          </a>
                        )}
                      </>
                    ))}
                  </div>
                )}
              </div>
            </>
            {conversations.length === 0 ? (
              <></>
            ) : (
              conversations.map((conv) => {
                const isAgent = conv.incoming === false;
                const rawBody = conv.body_text || conv.body || '';

                // Find and extract custom time (after @@@)
                let displayTime: any = conv.created_at;
                const atSymbolIndex = rawBody.indexOf('@@@');
                let messageText = rawBody;
                if (atSymbolIndex !== -1) {
                  // Extract the part after @@@ for the timestamp
                  const customTimePart: any = rawBody
                    .substring(atSymbolIndex + 3)
                    .trim();
                  // Remove @@@ and everything after from the message body
                  messageText = rawBody.substring(0, atSymbolIndex).trim();

                  // Try parsing custom time if it's in a readable format

                  const parsedTime = parseCustomDate(customTimePart);
                  if (parsedTime) {
                    displayTime = parsedTime;
                  }
                }

                // Determine if message contains HTML
                const isHTMLMessage = /<\/?[a-z][\s\S]*>/i.test(messageText);

                return (
                  <div
                    key={conv.id}
                    className={`flex ${isAgent ? 'justify-start' : 'justify-end'}`}
                  >
                    {isAgent && (
                      <div className="flex-shrink-0 mt-1 mr-3">
                        <div className="p-2 bg-blue-100 rounded-full border border-blue-200">
                          <Headset className="w-4 h-4 text-blue-600" />
                        </div>
                      </div>
                    )}

                    <div
                      className={`max-w-[60%] p-4 rounded-lg shadow break-words ${
                        isAgent
                          ? 'bg-lightgrayColor text-secondarytext rounded-tl-none'
                          : 'bg-primary100 text-secondarytext rounded-tr-none'
                      }`}
                    >
                      <div className="text-xs text-secondary600 mb-1">
                        {isAgent ? 'Agent' : 'You'} ·{' '}
                        {new Date(displayTime).toLocaleString('en-IN', {
                          timeZone: 'Asia/Kolkata',
                          hour12: true,
                        })}
                      </div>

                      {isHTMLMessage ? (
                        <div
                          className="whitespace-pre-wrap"
                          dangerouslySetInnerHTML={{ __html: messageText }}
                        />
                      ) : (
                        <p className="whitespace-pre-wrap leading-5 tracking-wide font-pangramregular text-xs">
                          {messageText}
                        </p>
                      )}

                      {conv.attachments && conv.attachments.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-4">
                          {conv.attachments.map((att) => (
                            <div key={att.id} className="w-32">
                              {att.content_type.startsWith('image/') ? (
                                <div
                                  onClick={() =>
                                    setPreviewImage(att.attachment_url)
                                  }
                                  className="cursor-pointer"
                                >
                                  <img
                                    src={att.attachment_url}
                                    alt={att.name}
                                    className="rounded border hover:opacity-80 transition"
                                  />
                                </div>
                              ) : (
                                <a
                                  href={att.attachment_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 underline"
                                >
                                  {att.name}
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {!isAgent && (
                      <div className="flex-shrink-0 mt-1 ml-3">
                        <div className="p-2 bg-gray-100 rounded-full border border-gray-300">
                          <User className="w-4 h-4 text-gray-700" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <form
            onSubmit={handleReplySubmit}
            className="flex flex-col gap-4 p-4 border-t border-gray-200 bg-white"
          >
            <div>
              <textarea
                className="w-full !h-20 font-pangramregular p-3 border border-gray-300 rounded-lg shadow-sm resize-none text-sm"
                rows={4}
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleReplySubmit(e);
                  }
                }}
                placeholder="Write your response..."
                required
              />
            </div>

            <div className="flex items-start sm:items-center  justify-start md:justify-between gap-4">
              {/* File Upload */}
              <label className="flex items-center gap-2 text-sm text-secondary600 cursor-pointer">
                <input
                  type="file"
                  className="hidden"
                  multiple
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    setReplyFiles(files);
                  }}
                />
                <span className="px-3 py-2 bg-gray-100 border border-gray-300 font-pangrammedium rounded flex gap-2 justify-center items-center hover:bg-gray-200">
                  <Paperclip className="w-5 h-5" /> Attach File
                </span>
                {replyFiles.length > 0 && (
                  <div className="text-gray-800 font-medium space-y-1">
                    {replyFiles.map((file, index) => (
                      <div key={index}>
                        {file.name.length > 25
                          ? `${file.name.slice(0, 25)}...`
                          : file.name}
                      </div>
                    ))}
                  </div>
                )}
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={replying || ticket?.status === 5}
                className="flex items-center justify-center gap-2 bg-primaryBg font-pangrammedium text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {replying && (
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    ></path>
                  </svg>
                )}
                {replying ? 'Sending...' : 'Send Reply'}
              </button>
            </div>

            {replyError && (
              <p className="text-red-500 text-sm mt-1">Error: {replyError}</p>
            )}
          </form>
        </div>
      </div>

      <div className="w-full md:w-[21%] sticky top-10 self-start h-[calc(100vh-40px)] overflow-auto">
        <TicketSidebar ticket={ticket} attachments={attachments} />
      </div>
      {previewImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="bg-white rounded-lg shadow-lg p-6 max-w-4xl w-1/2 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-0 right-0 text-secondary600 hover:text-black text-2xl"
            >
              ✕
            </button>
            <img
              src={previewImage}
              alt="Preview"
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
