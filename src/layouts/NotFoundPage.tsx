import { H1, Illustration, P } from 'components';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFoundPage = () => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-16">
      <div className="absolute inset-0 -z-10">
        <motion.span
          className="absolute top-12 right-12"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}>
          <Illustration name="socket two" width="150px" height="130px" />
        </motion.span>
        <motion.span
          className="absolute bottom-12 left-12"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}>
          <Illustration name="socket one" width="250px" height="140px" />
        </motion.span>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="z-0 min-h-[250px] w-[60%] max-w-3xl">
        <Illustration name="404" width="100%" className="max-w-3xl" height="auto" />
      </motion.div>
      <div className="z-10 mt-3 flex max-w-2xl flex-col items-center justify-center gap-2">
        <H1 bold>That page doesn’t exist!</H1>
        <P>Sorry the page you were looking for could not be found.</P>
        <P regular>
          Or you can return to our{' '}
          <Link to="/" className="text-primary-purple underline hover:text-primary-purple-hover">
            home page
          </Link>{' '}
          or{' '}
          <Link to="/" className="text-primary-purple underline hover:text-primary-purple-hover">
            contact us
          </Link>{' '}
          if you can’t find what you looking for.
        </P>
      </div>
    </div>
  );
};

export default NotFoundPage;
