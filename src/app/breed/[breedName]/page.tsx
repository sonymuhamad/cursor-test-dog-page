'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

interface BreedImageResponse {
  message: string;
  status: string;
}

export default function BreedDetailPage() {
  const params = useParams();
  const router = useRouter();
  const breedName = params.breedName as string;
  
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBreedImage = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://dog.ceo/api/breed/${breedName}/images/random`);
        const data: BreedImageResponse = await response.json();
        
        if (data.status === 'success') {
          setImageUrl(data.message);
        } else {
          setError('Failed to fetch breed image');
        }
      } catch (err) {
        setError('Error fetching breed image');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (breedName) {
      fetchBreedImage();
    }
  }, [breedName]);

  const handleRefreshImage = () => {
    setLoading(true);
    setError(null);
    fetch(`https://dog.ceo/api/breed/${breedName}/images/random`)
      .then(response => response.json())
      .then((data: BreedImageResponse) => {
        if (data.status === 'success') {
          setImageUrl(data.message);
        } else {
          setError('Failed to fetch breed image');
        }
      })
      .catch(err => {
        setError('Error fetching breed image');
        console.error('Error:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const displayBreedName = breedName.charAt(0).toUpperCase() + breedName.slice(1);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Breeds List
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            {displayBreedName} Dog Breed
          </h1>
          <p className="text-gray-600 mt-2">
            Random image of a {displayBreedName.toLowerCase()} dog
          </p>
        </div>

        {/* Image Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {loading && (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading image...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="text-red-600 mb-4">
                  <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <p className="text-lg font-medium mb-2">Oops! Something went wrong</p>
                  <p className="text-gray-600 mb-4">{error}</p>
                  <button 
                    onClick={handleRefreshImage}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          )}

          {imageUrl && !loading && !error && (
            <div className="text-center">
              <div className="relative inline-block">
                <Image
                  src={imageUrl}
                  alt={`Random ${displayBreedName.toLowerCase()} dog`}
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg max-w-full h-auto"
                  priority
                />
              </div>
              <div className="mt-6">
                <button
                  onClick={handleRefreshImage}
                  disabled={loading}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Loading...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      Get Another Image
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Breed Information */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            About {displayBreedName} Dogs
          </h2>
          <p className="text-gray-600 leading-relaxed">
            The {displayBreedName.toLowerCase()} is a wonderful dog breed with unique characteristics. 
            Each dog has its own personality and charm. Click the button above to see different 
            {displayBreedName.toLowerCase()} dogs and discover the variety within this breed.
          </p>
        </div>
      </div>
    </div>
  );
}
