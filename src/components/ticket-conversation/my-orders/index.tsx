import WsImage from '@/components/common/WsImage';
import { AppDispatch } from '@/store';
import {
  addMessageToTicket,
  viewTicketDetails,
} from '@/store/features/ticketsSlice';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import Style from './style.module.scss';

const decodeBase64 = (base64Str: string) => {
  const decodedStr = Buffer.from(base64Str, 'base64').toString('utf-8');
  return decodedStr;
};

const MyOrders = () => {
  const router = useRouter();
  const { ticketId, ord, status }: any = router.query;
  const decodeTicketId = ticketId ? decodeBase64(ticketId) : null;
  const decodedOrd = ord ? decodeBase64(ord) : null;
  const decodedStatus = status ? decodeBase64(status) : null;
  const match = decodedOrd?.match(/^(.+?)(\d+)?$/);
  const subPart = match && match[1] ? match[1].trim() : '';
  const ordPart = match && match[2] ? match[2] : '';
  const dispatch: AppDispatch = useDispatch();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState<any>(null);
  const [message, setMessage] = useState<string>('');
  const [author, setAuthor] = useState<any>('');
  const [reviewImage, setReviewImage] = useState<File[]>([]);
  const [imageName, setImageName] = useState<string[]>([]);
  const [count, setCount] = useState<any>(0);
  const [forceRefresh, setForceRefresh] = useState<any>(false);
  const [isSubmitAttempted, setIsSubmitAttempted] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null); // Ref for file input

  useEffect(() => {
    if (ticketId) {
      fetchData(ticketId);
    }
  }, [ticketId]);

  useEffect(() => {
    if (forceRefresh && ticketId) {
      fetchData(ticketId);
      setForceRefresh(false);
    }
  }, [forceRefresh, ticketId]);

  const fetchData = async (ticketId: any) => {
    setLoading(true);
    setError(null);
    const decodedTicket = await decodeBase64(ticketId);
    try {
      const response: any = await dispatch(
        viewTicketDetails({ ticket_id: decodedTicket })
      );

      if (response.payload.data) {
        setData(response.payload.data.data);
        setAuthor(response.payload.data.author);
      } else {
        setError('Failed to fetch ticket details.');
      }
    } catch (err) {
      setError('Error fetching ticket details.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = (e: any) => {
    e.preventDefault();
    router.back();
  };

  const uploadToZendesk = async (file: any) => {
    const fileTokens: any = [];
    const form = new FormData();

    form.append('images', file);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/zendesk/fileUpload`,
        {
          method: 'POST',
          body: form,
        }
      );

      const data = await response.json();

      fileTokens.push(data.token);
    } catch (error) {
      console.error('Error uploading file:', error);
    }

    return fileTokens;
  };

  const readFile = (e: any) => {
    const images = reviewImage;
    const names = imageName;

    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    let validFileCount = 0;
    if (e.target.files) {
      for (const file of e.target.files) {
        // formData.append('file', file); // Append multiple files
        if (allowedTypes.includes(file.type)) {
          images.push(file);
          names.push(file.name);
          validFileCount++;
        } else {
          toast.error(`File type not allowed: ${file.name}`);
          continue;
        }
      }
      setCount(count + validFileCount);
      setImageName(names);
      setReviewImage(images);
    }
  };

  const comments = data?.filter((item: any) => item.type === 'Comment');

  useEffect(() => {
    if (comments?.length > 0) {
      let dateOfComment = comments[0].created_at;
      dateOfComment = formatDate(dateOfComment);
      setCurrentDate(dateOfComment);
    }
  }, [data]);

  function formatDate(dateStr: string) {
    const date = new Date(dateStr);

    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('default', { month: 'short' });
    const year = date.getFullYear();
    const hours = date.getHours() % 12 || 12;
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const period = date.getHours() < 12 ? 'am' : 'pm';

    return `${day} ${month} ${year} ${hours}:${minutes} ${period}`;
  }

  const getStatusClass = (status: any) => {
    switch (status?.toLowerCase()) {
      case 'close':
        return Style['close'];
      case 'open':
        return Style['open'];
      default:
        return Style['other'];
    }
  };

  const capitalizeFirstLetter = (status: any) => {
    return status?.charAt(0)?.toUpperCase() + status?.slice(1)?.toLowerCase();
  };

  const handleSendMessage = async (e: any) => {
    e.preventDefault();
    setIsSubmitAttempted(true);

    if (!message.trim()) {
      toast.error('Please write some comments');
      return;
    }
    setForceRefresh(false);
    setLoading(true);
    const tokens: any = [];
    if (reviewImage.length > 0) {
      for (const file of reviewImage) {
        const uploadToken = await uploadToZendesk(file);
        tokens.push(uploadToken[0]);
      }
    }

    const payload = {
      ticket_id: decodeTicketId,
      subject: subPart,
      message: message,
      file: tokens,
    };

    try {
      const response = await dispatch(addMessageToTicket(payload));
      if (response.meta.requestStatus === 'fulfilled') {
        setMessage('');
        setReviewImage([]);
        setImageName([]);
        setCount(0);
        // ✅ Reset input field after form submit
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }

        const ticketDetailsResponse: any = await dispatch(
          viewTicketDetails({ ticket_id: decodeTicketId })
        );
        if (ticketDetailsResponse.payload.data) {
          setData(ticketDetailsResponse.payload.data.data);
          setForceRefresh(true);
        }
      }
    } catch (error) {
      setReviewImage([]);
      setImageName([]);
      console.error(error);
    } finally {
      setLoading(false);
      setForceRefresh(false);
      setCount(0);
    }
  };

  return (
    <>
      <section className={`${Style['myOrders']} ${Style['MyChat']}`}>
        <div className={`${Style['container']} ${Style['flex']}`}>
          <div className={Style['right-chart']}>
            <div className={Style['back']}>
              <a onClick={(e: any) => handleGoBack(e)}>
                <Image
                  src="/images/help-center/left-arrow.svg"
                  alt="left-arrow"
                  height={18}
                  width={18}
                />
              </a>
              <span>Ticket No. {decodeTicketId}</span>
            </div>

            <div className={Style['chat-column']}>
              <ul className={Style['ChatBx-right']}>
                {/* <li key={comment.id} className={comment.author === 'WS' ? Style['left'] : Style['right']}> */}
                {comments?.map((comment: any, index: any) => (
                  <li key={index} className={Style['right']}>
                    {comment.author_id == author ? (
                      <div className={Style['right-message']}>
                        <span>CS</span>
                        <div className={Style['right-text']}>
                          <h4 className={Style['heading']}>
                            <div
                              className={Style['html-body']}
                              dangerouslySetInnerHTML={{
                                __html: comment.html_body,
                              }}
                            />
                            {comment.attachments &&
                              comment.attachments.length > 0 &&
                              comment.attachments.map(
                                (attachment: any, index: any) => (
                                  <div
                                    className={Style['attachment']}
                                    key={index}
                                  >
                                    <button
                                      style={{ float: 'left' }}
                                      data-url={attachment.url}
                                      // onClick={() => attchmnt($(this))}
                                    >
                                      <Image
                                        src="/images/help-center/download.svg"
                                        alt="attachment"
                                        height={18}
                                        width={18}
                                      />
                                      <small>
                                        <Image
                                          src={attachment.content_url}
                                          style={{
                                            float: 'left',
                                            marginLeft: '5px',
                                          }}
                                          height={70}
                                          width={70}
                                          alt="attachment"
                                        />
                                      </small>
                                    </button>
                                  </div>
                                )
                              )}
                          </h4>

                          <p style={{ fontSize: '12px', color: '#454545' }}>
                            {formatDate(comment.created_at)}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className={Style['left-message']}>
                        <div className={Style['left-message-text']}>
                          <h4 className={Style['heading']}>
                            <div
                              className={Style['html-body']}
                              dangerouslySetInnerHTML={{
                                __html: comment.html_body,
                              }}
                            />
                            {comment.attachments &&
                              comment.attachments.length > 0 &&
                              comment.attachments.map(
                                (attachment: any, index: any) => (
                                  <div
                                    className={Style['attachment']}
                                    key={index}
                                  >
                                    <button
                                      style={{ float: 'left' }}
                                      data-url={attachment.url}
                                      // onClick={() => attchmnt($(this))}
                                    >
                                      <Image
                                        src="/images/help-center/download.svg"
                                        alt="attachment"
                                        height={18}
                                        width={18}
                                      />
                                      <small>
                                        <WsImage
                                          src={attachment.content_url}
                                          style={{
                                            float: 'left',
                                            marginLeft: '5px',
                                          }}
                                          alt=""
                                        />
                                      </small>
                                    </button>
                                  </div>
                                )
                              )}
                          </h4>
                          <p style={{ fontSize: '12px', color: '#454545' }}>
                            {formatDate(comment.created_at)}
                          </p>
                        </div>

                        <span>WS</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <form>
              <div className={Style['bottom']}>
                <span className={Style['file']}>
                  <div
                    className={Style['notification']}
                    style={{ display: count > 0 ? '' : 'none' }}
                  >
                    {count || ''}
                  </div>

                  <input
                    id="fileholder"
                    type="file"
                    name="attachments"
                    accept="image/*"
                    onChange={readFile}
                    ref={fileInputRef}
                    multiple
                  />
                  <Image
                    src="/images/help-center/attachment.svg"
                    alt="attachment"
                    height={24}
                    width={24}
                  />
                </span>
                <div className={Style['inputText']}>
                  <input
                    type="text"
                    name="message"
                    // className={Style['text']}
                    className={`${Style['text']} ${isSubmitAttempted && message.trim() === '' ? Style['error-border'] : ''}`}
                    placeholder={
                      isSubmitAttempted && message.trim() === ''
                        ? 'Please write some comments'
                        : 'Add text to this message'
                    }
                    id="message"
                    value={message}
                    onChange={(e) => {
                      e.preventDefault();
                      setMessage(e.target.value);
                    }}
                  />
                  <button
                    className={Style['BtnSand']}
                    onClick={(e: any) => handleSendMessage(e)}
                    disabled={loading || decodedStatus == 'closed'}
                    style={{
                      color: 'white',
                      cursor:
                        decodedStatus == 'closed' ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <div className={Style['button-content']}>
                      {loading ? (
                        <>
                          <Image
                            src="/images/help-center/spinner.svg"
                            alt="spinner"
                            height={15}
                            width={15}
                          />
                          <span> Send</span>
                        </>
                      ) : (
                        <button
                          disabled={decodedStatus == 'closed'}
                          style={{
                            color: 'white',
                            cursor:
                              decodedStatus == 'closed'
                                ? 'not-allowed'
                                : 'pointer',
                          }}
                        >
                          Send
                        </button>
                      )}
                    </div>
                    <Image
                      src="/images/help-center/send.svg"
                      alt="send"
                      height={18}
                      width={18}
                    />
                  </button>
                </div>
              </div>
            </form>

            <div className={Style['bottom']}>
              {error && <p className={Style['error']}>{error}</p>}
            </div>
          </div>
          <div className={Style['myaccount-left']}>
            <div className={Style['title']}>Ticket Detail</div>
            <ul>
              <li>
                Order<span>#{ordPart}</span>
              </li>
              <li>
                Type<span>{ordPart ? `${subPart} #${ordPart}` : subPart}</span>
              </li>
              <li>
                {/* Created Date<span>05 Feb 2025 5:33 pm</span> */}
                Created Date<span>{currentDate}</span>
              </li>
              <li>
                Status
                <span className={getStatusClass(decodedStatus)}>
                  {capitalizeFirstLetter(decodedStatus)}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default MyOrders;
